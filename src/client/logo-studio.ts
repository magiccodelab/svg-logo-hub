// 详情页交互：画布预览（背景 / 缩放 / 平移）、SVG 在线编辑与多格式导出打包。
// 全部在浏览器本地完成，不新增服务端接口。
import {
  COLOR_ATTRIBUTES,
  IMPLICIT_COLOR,
  collectCssColors,
  normalizeColor,
  relativeLuminance,
  replaceCssColors,
} from './svg-colors';
import { initCanvasViewport, initStickyFit } from './canvas-viewport';
import { refreshRanges } from './ui-controls';
import {
  BUNDLE_JPG_SIZES,
  BUNDLE_PNG_SIZES,
  BUNDLE_WEBP_SIZES,
  FAVICON_ICO_SIZES,
  createZip,
  encodeIco,
  sanitizeFileName,
  type ZipEntry,
} from './export-kit';

const SVG_NS = 'http://www.w3.org/2000/svg';
const SHAPE_SELECTOR = 'path,rect,circle,ellipse,polygon,polyline,text,tspan,use';
const ICO_SIZES = [16, 32, 48, 64, 128, 256];
const DATA_URI_DISPLAY_RE = /(data:image\/[a-zA-Z0-9.+-]+;base64,)([A-Za-z0-9+/=\s]{200,})/gi;
const MAX_DISPLAY_CHARS = 16000;

function formatCodeSnippet(svg: string, omittedLabel: string): string {
  if (!omittedLabel) return svg;
  let cleaned = svg.replace(DATA_URI_DISPLAY_RE, (_m, prefix: string, payload: string) => {
    return `${prefix}${payload.replace(/\s+/g, '').slice(0, 32)}${omittedLabel}`;
  });
  if (cleaned.length > MAX_DISPLAY_CHARS) {
    cleaned = `${cleaned.slice(0, MAX_DISPLAY_CHARS)}\n<!-- ${omittedLabel} -->\n</svg>`;
  }
  return cleaned;
}

type Background = 'transparent' | 'white' | 'black' | 'custom';
type ExportFormat = 'svg' | 'png' | 'jpg' | 'webp' | 'ico';
type ViewBox = [number, number, number, number];

interface StudioLabels {
  colorAria: string;
  noColors: string;
  edited: string;
  resetDone: string;
  downloading: string;
  packing: string;
  packed: string;
  failed: string;
  unsupported: string;
  darkSuffix: string;
  wordmarkSuffix: string;
  resetToast: string;
  colorCopiedPrefix: string;
  colorCopiedSuffix: string;
  svgCopied: string;
  copyFailed: string;
}

interface StudioState {
  colorMap: Map<string, string>;
  mono: string | null;
  background: Background;
  customBg: string;
  padding: number;
  radius: number;
}

class UnsupportedFormatError extends Error {}

// ---------------------------------------------------------------
// SVG 解析与编辑
// ---------------------------------------------------------------

function parseSvg(text: string): { doc: XMLDocument; root: SVGSVGElement; viewBox: ViewBox } {
  const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
  const root = doc.documentElement as unknown as SVGSVGElement;
  if (doc.getElementsByTagName('parsererror').length > 0 || root.localName !== 'svg') {
    throw new Error('invalid svg');
  }
  return { doc, root, viewBox: readViewBox(root) };
}

function readViewBox(root: Element): ViewBox {
  const raw = root.getAttribute('viewBox');
  if (raw) {
    const nums = raw.trim().split(/[\s,]+/).map(Number);
    if (nums.length === 4 && nums.every(Number.isFinite) && nums[2] > 0 && nums[3] > 0) {
      return nums as ViewBox;
    }
  }
  const w = parseFloat(root.getAttribute('width') || '');
  const h = parseFloat(root.getAttribute('height') || '');
  if (w > 0 && h > 0) return [0, 0, w, h];
  return [0, 0, 100, 100];
}

function isColorNeutralZone(el: Element): boolean {
  // mask 依赖亮度、clipPath 只取形状，改色会破坏显示
  for (let node: Element | null = el; node; node = node.parentElement) {
    const name = node.localName;
    if (name === 'mask' || name === 'clipPath') return true;
  }
  return false;
}

function styleDeclares(el: Element, prop: string): boolean {
  const style = el.getAttribute('style');
  return Boolean(style && new RegExp(`(^|;)\\s*${prop}\\s*:`, 'i').test(style));
}

function hasImplicitFill(root: Element): boolean {
  const hasStylesheetFill = Array.from(root.getElementsByTagName('style')).some((s) => /fill\s*:/i.test(s.textContent || ''));
  return Array.from(root.querySelectorAll(SHAPE_SELECTOR)).some((shape) => {
    if (isColorNeutralZone(shape)) return false;
    for (let node: Element | null = shape; node; node = node.parentElement) {
      if (node.hasAttribute('fill') || styleDeclares(node, 'fill')) return false;
      if (hasStylesheetFill && node.hasAttribute('class')) return false;
      if (node === root) break;
    }
    return true;
  });
}

function editableElements(root: Element): Element[] {
  return [root, ...Array.from(root.querySelectorAll('*'))].filter((el) => !isColorNeutralZone(el));
}

export function detectColors(text: string): string[] {
  const { root } = parseSvg(text);
  const counts = new Map<string, number>();
  const bump = (hex: string | null) => {
    if (hex) counts.set(hex, (counts.get(hex) || 0) + 1);
  };

  for (const el of editableElements(root)) {
    for (const attr of COLOR_ATTRIBUTES) bump(normalizeColor(el.getAttribute(attr)));
    const style = el.getAttribute('style');
    if (style) collectCssColors(style).forEach(bump);
    if (el.localName === 'style') collectCssColors(el.textContent || '').forEach(bump);
  }
  if (hasImplicitFill(root)) bump(IMPLICIT_COLOR);

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([hex]) => hex);
}

function isPristine(state: StudioState): boolean {
  return state.colorMap.size === 0 && !state.mono && state.background === 'transparent' && state.padding === 0;
}

function backgroundColor(state: StudioState): string | null {
  if (state.background === 'white') return '#ffffff';
  if (state.background === 'black') return '#000000';
  if (state.background === 'custom') return state.customBg;
  return null;
}

export function applyEdits(text: string, state: StudioState): { svg: string; viewBox: ViewBox } {
  const { doc, root, viewBox } = parseSvg(text);
  if (isPristine(state)) {
    if (!root.hasAttribute('viewBox')) {
      root.setAttribute('viewBox', viewBox.join(' '));
      return { svg: new XMLSerializer().serializeToString(doc), viewBox };
    }
    return { svg: text, viewBox };
  }

  const recolor = state.mono !== null || state.colorMap.size > 0;
  if (recolor) {
    const mapColor = (value: string): string => {
      const hex = normalizeColor(value);
      if (!hex) return value;
      if (state.mono) return state.mono;
      return state.colorMap.get(hex) ?? value;
    };
    for (const el of editableElements(root)) {
      for (const attr of COLOR_ATTRIBUTES) {
        const value = el.getAttribute(attr);
        if (value) el.setAttribute(attr, mapColor(value));
      }
      const style = el.getAttribute('style');
      if (style) el.setAttribute('style', replaceCssColors(style, mapColor));
      if (el.localName === 'style' && el.textContent) el.textContent = replaceCssColors(el.textContent, mapColor);
    }
    const implicitTarget = state.mono ?? state.colorMap.get(IMPLICIT_COLOR);
    if (implicitTarget && !root.hasAttribute('fill')) root.setAttribute('fill', implicitTarget);
  }

  const [x, y, w, h] = viewBox;
  const pad = (state.padding / 100) * Math.max(w, h);
  const next: ViewBox = [x - pad, y - pad, w + pad * 2, h + pad * 2];
  const round = (n: number) => Math.round(n * 1000) / 1000;

  const bg = backgroundColor(state);
  if (bg) {
    const rect = doc.createElementNS(SVG_NS, 'rect');
    rect.setAttribute('x', String(round(next[0])));
    rect.setAttribute('y', String(round(next[1])));
    rect.setAttribute('width', String(round(next[2])));
    rect.setAttribute('height', String(round(next[3])));
    const rx = (state.radius / 100) * Math.min(next[2], next[3]);
    if (rx > 0) rect.setAttribute('rx', String(round(rx)));
    rect.setAttribute('fill', bg);
    rect.setAttribute('style', `fill:${bg};stroke:none`);
    root.insertBefore(rect, root.firstChild);
  }

  root.setAttribute('viewBox', next.map(round).join(' '));
  root.removeAttribute('width');
  root.removeAttribute('height');
  return { svg: new XMLSerializer().serializeToString(doc), viewBox: next };
}

// ---------------------------------------------------------------
// 栅格化与下载
// ---------------------------------------------------------------

export function withPixelSize(svg: string, width: number, height: number): string {
  const { doc, root, viewBox } = parseSvg(svg);
  root.setAttribute('viewBox', viewBox.join(' '));
  root.setAttribute('width', String(width));
  root.setAttribute('height', String(height));
  root.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  return new XMLSerializer().serializeToString(doc);
}

interface RasterOptions {
  size: number;
  mime: 'image/png' | 'image/jpeg' | 'image/webp';
  square?: boolean;
  matte?: string;
  quality?: number;
}

async function rasterize(svg: string, viewBox: ViewBox, opts: RasterOptions): Promise<Blob> {
  const ratio = viewBox[2] / viewBox[3];
  const canvasW = opts.square ? opts.size : ratio >= 1 ? opts.size : Math.max(1, Math.round(opts.size * ratio));
  const canvasH = opts.square ? opts.size : ratio >= 1 ? Math.max(1, Math.round(opts.size / ratio)) : opts.size;
  const drawW = ratio >= canvasW / canvasH ? canvasW : canvasH * ratio;
  const drawH = ratio >= canvasW / canvasH ? canvasW / ratio : canvasH;

  const url = URL.createObjectURL(new Blob([withPixelSize(svg, drawW, drawH)], { type: 'image/svg+xml' }));
  try {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    await img.decode();

    const canvas = document.createElement('canvas');
    canvas.width = canvasW;
    canvas.height = canvasH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('canvas unavailable');
    if (opts.matte) {
      ctx.fillStyle = opts.matte;
      ctx.fillRect(0, 0, canvasW, canvasH);
    }
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, (canvasW - drawW) / 2, (canvasH - drawH) / 2, drawW, drawH);

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, opts.mime, opts.quality));
    if (!blob) throw new Error('encode failed');
    if (blob.type !== opts.mime) throw new UnsupportedFormatError(opts.mime);
    return blob;
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function blobBytes(blob: Blob): Promise<Uint8Array> {
  return new Uint8Array(await blob.arrayBuffer());
}

async function buildIco(svg: string, viewBox: ViewBox, sizes: readonly number[]): Promise<Uint8Array<ArrayBuffer>> {
  const images = [];
  for (const size of sizes) {
    images.push({ size, png: await blobBytes(await rasterize(svg, viewBox, { size, mime: 'image/png', square: true })) });
  }
  return encodeIco(images);
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

// ---------------------------------------------------------------
// 预览尺寸：与服务端 svg-meta 的等视觉面积算法一致
// ---------------------------------------------------------------

function adaptiveSize(ratio: number): { width: number; height: number } {
  const safe = Number.isFinite(ratio) && ratio > 0 ? ratio : 1;
  const base = 200;
  let width = safe >= 1 ? base * Math.pow(safe, 0.48) : base * Math.pow(1 / safe, 0.38) * safe;
  let height = width / safe;
  if (width > 420) {
    width = 420;
    height = width / safe;
  }
  if (height > 228) {
    height = 228;
    width = height * safe;
  }
  return { width: Math.max(24, Math.round(width)), height: Math.max(24, Math.round(height)) };
}

// ---------------------------------------------------------------
// 页面绑定
// ---------------------------------------------------------------

const $ = <T extends Element = HTMLElement>(id: string) => document.getElementById(id) as T | null;

function setPressed(buttons: Element[], active: Element | null) {
  buttons.forEach((btn) => btn.setAttribute('aria-pressed', btn === active ? 'true' : 'false'));
}

export function initLogoDetail() {
  const detailRoot = $('logo-detail-root');
  if (!detailRoot) return;

  let labels: StudioLabels;
  try {
    labels = JSON.parse(detailRoot.dataset.labels || '{}');
  } catch {
    return;
  }
  const toast = (msg: string) => window.showToast?.(msg);
  const displayName = detailRoot.dataset.name || 'logo';
  const slug = detailRoot.dataset.slug || 'logo';
  const baseName = sanitizeFileName(displayName, slug);
  const wordmarkUrl = detailRoot.dataset.wordmarkUrl || '';

  const primaryUrl = detailRoot.dataset.svgUrl || '';
  const darkUrl = detailRoot.dataset.darkSvgUrl || '';
  const codeEl = $('svg-raw-code');
  const darkCodeEl = $('svg-dark-code');
  const omittedLabel = codeEl?.dataset.omittedLabel || '';
  let primarySvg = codeEl?.textContent || '';
  let darkSvg = darkCodeEl?.textContent || '';
  let primaryTruncated = codeEl?.dataset.truncated === 'true';
  let darkTruncated = darkCodeEl?.dataset.truncated === 'true';
  let fullSvgPromise: Promise<void> | null = null;

  async function ensureFullSvgLoaded(): Promise<void> {
    if (!primaryTruncated && !darkTruncated) return;
    if (!fullSvgPromise) {
      fullSvgPromise = (async () => {
        if (primaryTruncated && primaryUrl) {
          try {
            const res = await fetch(primaryUrl);
            if (res.ok) {
              primarySvg = await res.text();
              primaryTruncated = false;
            }
          } catch {}
        }
        if (darkTruncated && darkUrl) {
          try {
            const res = await fetch(darkUrl);
            if (res.ok) {
              darkSvg = await res.text();
              darkTruncated = false;
            }
          } catch {}
        }
      })();
    }
    await fullSvgPromise;
  }

  const previewImg = $<HTMLImageElement>('preview-img');
  const stage = $('preview-stage');
  const artboard = $('artboard-container');
  const editedBadge = $('studio-edited-badge');

  let variant: 'default' | 'dark' = 'default';
  let previewUrl: string | null = null;
  let output = { svg: primarySvg, viewBox: [0, 0, 100, 100] as ViewBox };

  const state: StudioState = {
    colorMap: new Map(),
    mono: null,
    background: 'transparent',
    customBg: '#3b82f6',
    padding: 0,
    radius: 0,
  };

  const baseSvg = () => (variant === 'dark' && darkSvg ? darkSvg : primarySvg);
  const baseUrl = () => (variant === 'dark' && darkUrl ? darkUrl : primaryUrl);

  let previewSeq = 0;

  function setPreviewSource(viewBox: ViewBox, _edited: boolean) {
    if (!previewImg) return;
    const ratio = viewBox[2] > 0 && viewBox[3] > 0 ? viewBox[2] / viewBox[3] : 1;
    const { width, height } = adaptiveSize(ratio);
    const currentScale = Number(previewImg.dataset.scale) || 1;
    previewImg.dataset.baseWidth = String(width);
    previewImg.dataset.baseHeight = String(height);
    previewImg.style.width = `${Math.round(width * currentScale)}px`;
    previewImg.style.height = `${Math.round(height * currentScale)}px`;
    previewImg.style.aspectRatio = `${viewBox[2]} / ${viewBox[3]}`;

    if (!output.svg) {
      previewImg.src = baseUrl();
      return;
    }

    const seq = ++previewSeq;
    const hiResW = ratio >= 1 ? 1024 : Math.max(64, Math.round(1024 * ratio));
    const hiResH = ratio >= 1 ? Math.max(64, Math.round(1024 / ratio)) : 1024;
    let hiResSvg = output.svg;
    try {
      hiResSvg = withPixelSize(output.svg, hiResW, hiResH);
    } catch {
      hiResSvg = output.svg;
    }
    const nextUrl = URL.createObjectURL(new Blob([hiResSvg], { type: 'image/svg+xml' }));
    const preload = new Image();
    preload.decoding = 'async';
    preload.src = nextUrl;
    void preload
      .decode()
      .catch(() => undefined)
      .finally(() => {
        if (seq !== previewSeq) {
          URL.revokeObjectURL(nextUrl);
          return;
        }
        const prev = previewUrl;
        previewUrl = nextUrl;
        previewImg.src = nextUrl;
        if (prev) URL.revokeObjectURL(prev);
      });
  }

  let renderQueued = false;
  function render() {
    renderQueued = false;
    try {
      output = applyEdits(baseSvg(), state);
    } catch {
      output = { svg: baseSvg(), viewBox: [0, 0, 100, 100] };
      return;
    }
    const edited = !isPristine(state);
    setPreviewSource(output.viewBox, edited);
    if (codeEl) codeEl.textContent = formatCodeSnippet(output.svg, omittedLabel);
    if (editedBadge) editedBadge.hidden = !edited;
  }
  function scheduleRender() {
    if (renderQueued) return;
    renderQueued = true;
    if (primaryTruncated || darkTruncated) {
      void ensureFullSvgLoaded().then(() => requestAnimationFrame(render));
    } else {
      requestAnimationFrame(render);
    }
  }

  // ---------- 颜色 ----------
  const colorsBox = $('studio-colors');
  const monoToggle = $<HTMLInputElement>('studio-mono');
  const monoColor = $<HTMLInputElement>('studio-mono-color');

  function renderColorList() {
    if (!colorsBox) return;
    const isCurrentTruncated = variant === 'dark' && darkSvg ? darkTruncated : primaryTruncated;
    if (isCurrentTruncated) return;
    let colors: string[] = [];
    try {
      colors = detectColors(baseSvg());
    } catch {
      colors = [];
    }
    colorsBox.replaceChildren();
    if (colors.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'text-caption text-text-muted';
      empty.textContent = labels.noColors;
      colorsBox.append(empty);
      return;
    }
    for (const hex of colors) {
      const label = document.createElement('label');
      label.className =
        'studio-color group flex items-center gap-2 h-10 pl-1 pr-3.5 rounded-full bg-surface-2 border border-border-soft hover:border-border-strong cursor-pointer';
      const input = document.createElement('input');
      input.type = 'color';
      input.value = state.colorMap.get(hex) || hex;
      input.className = 'swatch-input';
      input.dataset.key = hex;
      const colorName = `${labels.colorAria} ${hex.toUpperCase()}`;
      input.setAttribute('aria-label', colorName);
      input.dataset.tooltip = colorName;
      const text = document.createElement('span');
      text.className = 'font-mono text-caption text-text-secondary group-hover:text-text-primary tabular-nums';
      text.textContent = input.value.toUpperCase();
      input.addEventListener('input', () => {
        if (input.value.toLowerCase() === hex) state.colorMap.delete(hex);
        else state.colorMap.set(hex, input.value.toLowerCase());
        text.textContent = input.value.toUpperCase();
        scheduleRender();
      });
      label.append(input, text);
      colorsBox.append(label);
    }
    syncMonoUi();
  }

  function syncMonoUi() {
    const isMono = Boolean(monoToggle?.checked);
    colorsBox?.querySelectorAll('input').forEach((input) => {
      (input as HTMLInputElement).disabled = isMono;
    });
    colorsBox?.classList.toggle('opacity-50', isMono);
    if (monoColor) monoColor.disabled = !isMono;
  }

  monoToggle?.addEventListener('change', () => {
    state.mono = monoToggle.checked ? (monoColor?.value || '#000000').toLowerCase() : null;
    syncMonoUi();
    scheduleRender();
  });
  monoColor?.addEventListener('input', () => {
    if (!monoToggle?.checked) return;
    state.mono = monoColor.value.toLowerCase();
    scheduleRender();
  });

  // ---------- 背景、内边距、圆角 ----------
  const bgButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-studio-bg]'));
  const bgColor = $<HTMLInputElement>('studio-bg-color');
  const padding = $<HTMLInputElement>('studio-padding');
  const paddingValue = $('studio-padding-value');
  const radius = $<HTMLInputElement>('studio-radius');
  const radiusValue = $('studio-radius-value');

  function syncBackgroundUi() {
    setPressed(bgButtons, bgButtons.find((b) => b.dataset.studioBg === state.background) || null);
    if (radius) radius.disabled = state.background === 'transparent';
    radius?.closest('[data-radius-row]')?.classList.toggle('opacity-50', state.background === 'transparent');
  }

  bgButtons.forEach((btn) =>
    btn.addEventListener('click', () => {
      state.background = (btn.dataset.studioBg as Background) || 'transparent';
      if (state.background === 'custom' && bgColor) state.customBg = bgColor.value;
      syncBackgroundUi();
      scheduleRender();
    })
  );
  bgColor?.addEventListener('input', () => {
    state.customBg = bgColor.value;
    state.background = 'custom';
    syncBackgroundUi();
    scheduleRender();
  });
  padding?.addEventListener('input', () => {
    state.padding = Number(padding.value) || 0;
    if (paddingValue) paddingValue.textContent = `${state.padding}%`;
    scheduleRender();
  });
  radius?.addEventListener('input', () => {
    state.radius = Number(radius.value) || 0;
    if (radiusValue) radiusValue.textContent = `${state.radius}%`;
    scheduleRender();
  });

  function resetStudio(announce: boolean) {
    state.colorMap.clear();
    state.mono = null;
    state.background = 'transparent';
    state.padding = 0;
    state.radius = 0;
    if (monoToggle) monoToggle.checked = false;
    if (padding) padding.value = '0';
    if (paddingValue) paddingValue.textContent = '0%';
    if (radius) radius.value = '0';
    if (radiusValue) radiusValue.textContent = '0%';
    refreshRanges();
    renderColorList();
    syncBackgroundUi();
    scheduleRender();
    if (announce) toast(labels.resetDone);
  }
  $('studio-reset')?.addEventListener('click', () => resetStudio(true));

  // ---------- 单个导出 ----------
  const formatButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-studio-format]'));
  const sizeSelect = $<HTMLSelectElement>('studio-size');
  let format: ExportFormat = 'png';

  function syncFormatUi() {
    setPressed(formatButtons, formatButtons.find((b) => b.dataset.studioFormat === format) || null);
    if (sizeSelect) sizeSelect.disabled = format === 'svg' || format === 'ico';
  }
  formatButtons.forEach((btn) =>
    btn.addEventListener('click', () => {
      format = (btn.dataset.studioFormat as ExportFormat) || 'png';
      syncFormatUi();
    })
  );

  async function withBusy(button: HTMLButtonElement | null, busyText: string, task: (setText: (t: string) => void) => Promise<void>) {
    if (!button || button.getAttribute('aria-busy') === 'true') return;
    const labelEl = button.querySelector('[data-label]') as HTMLElement | null;
    const original = labelEl?.textContent || '';
    const setText = (t: string) => {
      if (labelEl) labelEl.textContent = t;
    };
    button.setAttribute('aria-busy', 'true');
    button.disabled = true;
    setText(busyText);
    try {
      await task(setText);
    } catch (error) {
      toast(error instanceof UnsupportedFormatError ? labels.unsupported : labels.failed);
    } finally {
      button.removeAttribute('aria-busy');
      button.disabled = false;
      setText(original);
    }
  }

  // ---------- 下载后场景化配套工具引导 ----------
  const postDownloadPanel = $('post-download-next');
  let postDownloadDismissed = false;
  function revealPostDownloadNext() {
    if (!postDownloadPanel || postDownloadDismissed) return;
    postDownloadPanel.hidden = false;
  }
  $('post-download-close')?.addEventListener('click', () => {
    postDownloadDismissed = true;
    if (postDownloadPanel) postDownloadPanel.hidden = true;
  });
  document.querySelectorAll<HTMLAnchorElement>('[data-track-download]').forEach((link) => {
    link.addEventListener('click', () => revealPostDownloadNext());
  });

  const downloadBtn = $<HTMLButtonElement>('studio-download');
  downloadBtn?.addEventListener('click', () =>
    withBusy(downloadBtn, labels.downloading, async () => {
      await ensureFullSvgLoaded();
      render();
      const { svg, viewBox } = output;
      const size = Number(sizeSelect?.value) || 1024;
      if (format === 'svg') {
        triggerDownload(new Blob([svg], { type: 'image/svg+xml' }), `${baseName}.svg`);
      } else if (format === 'ico') {
        triggerDownload(new Blob([await buildIco(svg, viewBox, ICO_SIZES)], { type: 'image/x-icon' }), `${baseName}.ico`);
      } else {
        const mime = format === 'jpg' ? 'image/jpeg' : format === 'webp' ? 'image/webp' : 'image/png';
        const blob = await rasterize(svg, viewBox, {
          size,
          mime,
          matte: format === 'jpg' ? '#ffffff' : undefined,
          quality: format === 'png' ? undefined : 0.92,
        });
        triggerDownload(blob, `${baseName}-${size}.${format}`);
      }
      revealPostDownloadNext();
    })
  );

  // ---------- 一键打包 ----------
  const zipBtn = $<HTMLButtonElement>('studio-zip');
  zipBtn?.addEventListener('click', () =>
    withBusy(zipBtn, labels.packing, async (setText) => {
      await ensureFullSvgLoaded();
      render();
      const { svg, viewBox } = output;
      const dir = baseName;
      const encoder = new TextEncoder();
      const entries: ZipEntry[] = [{ path: `${dir}/${baseName}.svg`, data: encoder.encode(svg) }];

      if (darkSvg && variant === 'default') {
        entries.push({ path: `${dir}/${baseName}-${labels.darkSuffix}.svg`, data: encoder.encode(darkSvg) });
      }
      if (wordmarkUrl) {
        try {
          const res = await fetch(wordmarkUrl);
          if (res.ok) entries.push({ path: `${dir}/${baseName}-${labels.wordmarkSuffix}.svg`, data: new Uint8Array(await res.arrayBuffer()) });
        } catch {
          // 字标版本只是附带资源，获取失败不影响主包
        }
      }

      type Job = { path: string; run: () => Promise<Uint8Array> };
      const jobs: Job[] = [
        ...BUNDLE_PNG_SIZES.map((size) => ({
          path: `${dir}/PNG/${baseName}-${size}.png`,
          run: async () => blobBytes(await rasterize(svg, viewBox, { size, mime: 'image/png' })),
        })),
        ...BUNDLE_JPG_SIZES.map((size) => ({
          path: `${dir}/JPG/${baseName}-${size}.jpg`,
          run: async () => blobBytes(await rasterize(svg, viewBox, { size, mime: 'image/jpeg', matte: '#ffffff', quality: 0.92 })),
        })),
        ...BUNDLE_WEBP_SIZES.map((size) => ({
          path: `${dir}/WebP/${baseName}-${size}.webp`,
          run: async () => blobBytes(await rasterize(svg, viewBox, { size, mime: 'image/webp', quality: 0.92 })),
        })),
        { path: `${dir}/ICO/${baseName}.ico`, run: () => buildIco(svg, viewBox, ICO_SIZES) },
        { path: `${dir}/Favicon/favicon.ico`, run: () => buildIco(svg, viewBox, FAVICON_ICO_SIZES) },
        {
          path: `${dir}/Favicon/apple-touch-icon.png`,
          run: async () => blobBytes(await rasterize(svg, viewBox, { size: 180, mime: 'image/png', square: true, matte: backgroundColor(state) ? undefined : '#ffffff' })),
        },
        {
          path: `${dir}/Favicon/icon-192.png`,
          run: async () => blobBytes(await rasterize(svg, viewBox, { size: 192, mime: 'image/png', square: true })),
        },
        {
          path: `${dir}/Favicon/icon-512.png`,
          run: async () => blobBytes(await rasterize(svg, viewBox, { size: 512, mime: 'image/png', square: true })),
        },
      ];

      let done = 0;
      for (const job of jobs) {
        done += 1;
        setText(`${labels.packing} ${done}/${jobs.length}`);
        try {
          entries.push({ path: job.path, data: await job.run() });
        } catch (error) {
          // 浏览器不支持某种编码（如部分 Safari 不支持 WebP 导出）时跳过该格式
          if (!(error instanceof UnsupportedFormatError)) throw error;
        }
      }

      const zip = createZip(entries);
      triggerDownload(new Blob([zip], { type: 'application/zip' }), `${baseName}.zip`);
      toast(labels.packed);
      revealPostDownloadNext();
    })
  );

  // ---------- 画布背景与版本 ----------
  const canvasBgButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-canvas-bg]'));
  const variantButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-variant]'));
  const STAGE_BACKDROP: Record<string, string> = { grid: 'checker', light: 'white', dark: 'ink' };

  function setVariant(next: 'default' | 'dark') {
    if (!darkSvg || variant === next) return;
    variant = next;
    setPressed(variantButtons, variantButtons.find((b) => b.dataset.variant === next) || null);
    state.colorMap.clear();
    renderColorList();
    scheduleRender();
  }

  function setCanvasBackdrop(btn: HTMLButtonElement) {
    const bg = btn.dataset.canvasBg || 'grid';
    canvasBgButtons.forEach((b) => {
      const isChecked = b === btn;
      b.setAttribute('aria-checked', isChecked ? 'true' : 'false');
      b.tabIndex = isChecked ? 0 : -1;
    });
    stage?.setAttribute('data-backdrop', STAGE_BACKDROP[bg] || 'checker');
    artboard?.setAttribute('data-canvas-theme', bg === 'dark' ? 'dark' : 'light');
    setVariant(bg === 'dark' ? 'dark' : 'default');
  }

  canvasBgButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => setCanvasBackdrop(btn));
    // 单选组：方向键切换选项，且不冒泡到画布快捷键
    btn.addEventListener('keydown', (e) => {
      const delta = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!delta) return;
      e.preventDefault();
      e.stopPropagation();
      const next = canvasBgButtons[(index + delta + canvasBgButtons.length) % canvasBgButtons.length];
      setCanvasBackdrop(next);
      next.focus();
    });
  });
  variantButtons.forEach((btn) => btn.addEventListener('click', () => setVariant(btn.dataset.variant === 'dark' ? 'dark' : 'default')));

  // ---------- 缩放与平移 ----------
  initCanvasViewport();
  initStickyFit($('detail-sticky-column'));

  // ---------- 复制 ----------
  document.querySelectorAll<HTMLButtonElement>('.copy-color-btn').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const color = btn.dataset.color || '';
      try {
        await window.copyText?.(color);
        toast(labels.colorCopiedPrefix + color.toUpperCase() + labels.colorCopiedSuffix);
      } catch {
        toast(labels.copyFailed);
      }
    })
  );

  async function copySvg() {
    try {
      await ensureFullSvgLoaded();
      render();
      await window.copyText?.(output.svg);
      toast(labels.svgCopied);
      revealPostDownloadNext();
    } catch {
      toast(labels.copyFailed);
    }
  }
  $('copy-svg-btn')?.addEventListener('click', copySvg);
  $('copy-code-inline-btn')?.addEventListener('click', copySvg);

  // 预览图上的色块文字对比度（色板卡片）
  document.querySelectorAll<HTMLElement>('[data-swatch-text]').forEach((el) => {
    const hex = normalizeColor(el.dataset.swatchText);
    if (hex) el.style.color = relativeLuminance(hex) > 0.45 ? '#18181b' : '#ffffff';
  });

  renderColorList();
  syncBackgroundUi();
  syncFormatUi();
  if (!primaryTruncated && primarySvg) {
    try {
      output = applyEdits(primarySvg, state);
    } catch {
      output = { svg: primarySvg, viewBox: [0, 0, 100, 100] };
    }
    setPreviewSource(output.viewBox, false);
  } else if (primaryTruncated) {
    void ensureFullSvgLoaded().then(() => {
      try {
        renderColorList();
        output = applyEdits(baseSvg(), state);
        setPreviewSource(output.viewBox, !isPristine(state));
      } catch {}
    });
  }
}

declare global {
  interface Window {
    showToast?: (msg: string) => void;
    copyText?: (text: string) => Promise<boolean>;
  }
}
