// 详情页画布交互：滚轮以光标为中心缩放、拖动平移、双指捏合、双击放大、快捷键与全屏。
// 所有更新合并到每帧一次；离散跳转（按钮、双击、快捷键）带过渡，连续手势实时跟手。
import {
  MAX_SCALE,
  MIN_SCALE,
  clampPan,
  formatPercent,
  identityView,
  isIdentity,
  panBy,
  pinch,
  toggleZoom,
  wheelFactor,
  zoomAt,
  zoomStep,
  zoomTo,
  type Point,
  type View,
} from './viewport';

const KEY_PAN_PX = 40;

function pointIn(element: HTMLElement, event: { clientX: number; clientY: number }): Point {
  const rect = element.getBoundingClientRect();
  return { x: event.clientX - rect.left - rect.width / 2, y: event.clientY - rect.top - rect.height / 2 };
}

function isEditable(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null;
  return Boolean(el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)));
}

export function initCanvasViewport() {
  const stageEl = document.getElementById('artboard-stage');
  const layer = document.getElementById('artboard-viewport');
  if (!stageEl || !layer) return;
  const previewImg = document.getElementById('preview-img') as HTMLImageElement | null;
  const player = document.getElementById('artboard-player');
  const zoomInBtn = document.getElementById('zoom-in-btn') as HTMLButtonElement | null;
  const zoomOutBtn = document.getElementById('zoom-out-btn') as HTMLButtonElement | null;
  const zoomLabel = document.getElementById('zoom-level-label') as HTMLButtonElement | null;
  const fitBtn = document.getElementById('fit-view-btn') as HTMLButtonElement | null;
  const fullscreenBtn = document.getElementById('fullscreen-btn') as HTMLButtonElement | null;

  let target: View = identityView();
  let isSmooth = false;
  let frame = 0;
  let smoothTimer: ReturnType<typeof setTimeout> | undefined;
  const pointers = new Map<number, Point>();

  function render() {
    frame = 0;
    target = clampPan(target, { width: stageEl!.clientWidth, height: stageEl!.clientHeight });
    const rx = Math.round(target.x);
    const ry = Math.round(target.y);
    layer!.dataset.smooth = isSmooth ? 'true' : 'false';
    layer!.style.transform = rx === 0 && ry === 0 ? 'none' : `translate(${rx}px, ${ry}px)`;
    if (previewImg) {
      const baseW = Number(previewImg.dataset.baseWidth) || 200;
      const baseH = Number(previewImg.dataset.baseHeight) || 200;
      previewImg.dataset.scale = String(target.scale);
      previewImg.style.width = `${Math.round(baseW * target.scale)}px`;
      previewImg.style.height = `${Math.round(baseH * target.scale)}px`;
    }
    if (zoomLabel) zoomLabel.textContent = formatPercent(target.scale);
    if (zoomOutBtn) zoomOutBtn.disabled = target.scale <= MIN_SCALE;
    if (zoomInBtn) zoomInBtn.disabled = target.scale >= MAX_SCALE;
    if (fitBtn) fitBtn.disabled = isIdentity(target);
    // 未缩放时单指滑动交给页面滚动，缩放后才接管拖拽
    stageEl!.style.touchAction = isIdentity(target) ? 'pan-y' : 'none';
    if (isSmooth) {
      clearTimeout(smoothTimer);
      smoothTimer = setTimeout(() => (layer!.dataset.smooth = 'false'), 260);
    }
  }

  function update(next: (view: View) => View, smooth: boolean) {
    target = next(target);
    isSmooth = smooth;
    if (!frame) frame = requestAnimationFrame(render);
  }

  const zoomIn = () => update((v) => zoomStep(v, 1), true);
  const zoomOut = () => update((v) => zoomStep(v, -1), true);
  const actualSize = () => update((v) => zoomTo(v, 1), true);
  const fit = () => update(identityView, true);

  zoomInBtn?.addEventListener('click', zoomIn);
  zoomOutBtn?.addEventListener('click', zoomOut);
  zoomLabel?.addEventListener('click', actualSize);
  fitBtn?.addEventListener('click', fit);

  stageEl.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      // 触控板横向双指滑动：平移；其余（鼠标滚轮、纵向滑动、捏合）：以光标为中心缩放
      if (!e.ctrlKey && e.deltaMode === 0 && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        update((v) => panBy(v, -e.deltaX, 0), false);
        return;
      }
      const point = pointIn(stageEl, e);
      const factor = wheelFactor(e.deltaY, e.deltaMode, e.ctrlKey);
      update((v) => zoomAt(v, factor, point), false);
    },
    { passive: false }
  );

  stageEl.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pointers.set(e.pointerId, pointIn(stageEl, e));
    stageEl.setPointerCapture(e.pointerId);
    if (e.pointerType !== 'touch') stageEl.dataset.dragging = 'true';
  });

  stageEl.addEventListener('pointermove', (e) => {
    const previous = pointers.get(e.pointerId);
    if (!previous) return;
    const next = pointIn(stageEl, e);
    if (pointers.size >= 2) {
      const other = [...pointers.entries()].find(([id]) => id !== e.pointerId)?.[1];
      if (other) update((v) => pinch(v, previous, other, next, other), false);
    } else if (e.pointerType !== 'touch' || !isIdentity(target)) {
      update((v) => panBy(v, next.x - previous.x, next.y - previous.y), false);
    }
    pointers.set(e.pointerId, next);
  });

  const endPointer = (e: PointerEvent) => {
    pointers.delete(e.pointerId);
    if (pointers.size === 0) delete stageEl.dataset.dragging;
  };
  stageEl.addEventListener('pointerup', endPointer);
  stageEl.addEventListener('pointercancel', endPointer);

  stageEl.addEventListener('dblclick', (e) => {
    const point = pointIn(stageEl, e);
    update((v) => toggleZoom(v, point), true);
  });

  stageEl.addEventListener('keydown', (e) => {
    if (isEditable(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;
    const actions: Record<string, () => void> = {
      '+': zoomIn,
      '=': zoomIn,
      '-': zoomOut,
      '_': zoomOut,
      '0': actualSize,
      f: fit,
      F: fit,
      ArrowLeft: () => update((v) => panBy(v, KEY_PAN_PX, 0), true),
      ArrowRight: () => update((v) => panBy(v, -KEY_PAN_PX, 0), true),
      ArrowUp: () => update((v) => panBy(v, 0, KEY_PAN_PX), true),
      ArrowDown: () => update((v) => panBy(v, 0, -KEY_PAN_PX), true),
    };
    const action = actions[e.key];
    if (!action) return;
    e.preventDefault();
    action();
  });

  // 画布尺寸变化（窗口缩放、全屏切换）后重新约束平移范围
  new ResizeObserver(() => update((v) => v, false)).observe(stageEl);

  if (player && fullscreenBtn && document.fullscreenEnabled) {
    fullscreenBtn.hidden = false;
    const sync = () => {
      const isFull = document.fullscreenElement === player;
      fullscreenBtn.setAttribute('aria-pressed', isFull ? 'true' : 'false');
      fullscreenBtn.setAttribute('aria-label', (isFull ? fullscreenBtn.dataset.exitLabel : fullscreenBtn.dataset.enterLabel) || '');
      fullscreenBtn.dataset.tooltip = fullscreenBtn.getAttribute('aria-label') || '';
      fullscreenBtn.querySelector('[data-icon="enter"]')?.toggleAttribute('hidden', isFull);
      fullscreenBtn.querySelector('[data-icon="exit"]')?.toggleAttribute('hidden', !isFull);
    };
    fullscreenBtn.addEventListener('click', () => {
      if (document.fullscreenElement) void document.exitFullscreen();
      else void player.requestFullscreen().catch(() => undefined);
    });
    document.addEventListener('fullscreenchange', sync);
  }

  render();
}

/**
 * 粘性左栏比窗口还高时，按顶部吸附会挡住下半部分。此时改为按底边吸附：
 * 先随页面滚动到底部完整露出，再停住。
 */
export function initStickyFit(element: HTMLElement | null, top = 80, bottomGap = 16) {
  if (!element) return;
  const update = () => {
    element.style.top = `${Math.min(top, window.innerHeight - element.offsetHeight - bottomGap)}px`;
  };
  update();
  new ResizeObserver(update).observe(element);
  window.addEventListener('resize', update, { passive: true });
}
