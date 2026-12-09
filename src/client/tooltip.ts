// 全站悬浮提示：取代浏览器原生 title 提示。
//
// 用法：在任意元素上写 data-tooltip="提示文字"，可选
//   data-tooltip-kbd="快捷键"   提示右侧附带一枚按键胶囊
//   data-tooltip-side="bottom"  指定首选方向（默认 top，空间不足自动翻转）
//
// 行为：
//   - 鼠标 / 笔悬停 400ms 后出现；刚看过一个提示后移到相邻控件时立即出现
//   - 键盘聚焦（:focus-visible）立即出现；触屏不出现，避免长按误触
//   - 按下、滚动、滚轮、Esc、窗口缩放、失焦时收起
//   - 兜底：任何元素若被写上原生 title（含脚本动态写入），会在悬停前被改写为 data-tooltip，
//     因此不会再出现浏览器自带的黄色提示框
//
// 提示节点只有一个，随全屏元素迁移，保证画布全屏时同样可见。

const SHOW_DELAY = 400;
const WARM_WINDOW = 500;
const GAP = 10;
const EDGE = 8;

let tip: HTMLDivElement | null = null;
let labelEl: HTMLSpanElement | null = null;
let kbdEl: HTMLElement | null = null;
let anchor: HTMLElement | null = null;
let showTimer: ReturnType<typeof setTimeout> | undefined;
let guardTimer: ReturnType<typeof setInterval> | undefined;
let lastHiddenAt = 0;
let isInstalled = false;

/** 原生 title 不适用的节点：文档元数据与 iframe 的 title 是语义信息，不是悬浮提示 */
const TITLE_IGNORED = 'link, meta, style, script, iframe, title';

function ensureTip(): HTMLDivElement {
  if (tip) return tip;
  tip = document.createElement('div');
  tip.id = 'ui-tooltip';
  tip.className = 'tooltip';
  tip.setAttribute('role', 'tooltip');
  tip.dataset.visible = 'false';
  labelEl = document.createElement('span');
  labelEl.className = 'tooltip-label';
  kbdEl = document.createElement('kbd');
  kbdEl.className = 'tooltip-kbd';
  kbdEl.hidden = true;
  tip.append(labelEl, kbdEl);
  (document.fullscreenElement ?? document.body).appendChild(tip);
  return tip;
}

/** 把 title 属性迁移成 data-tooltip，并保证图标按钮仍有可访问名称 */
function adoptTitle(el: Element) {
  if (!(el instanceof HTMLElement) || el.matches(TITLE_IGNORED)) return;
  const title = el.getAttribute('title');
  if (title === null) return;
  el.removeAttribute('title');
  const text = title.trim();
  if (!text) return;
  if (!el.dataset.tooltip) el.dataset.tooltip = text;
  if (!el.hasAttribute('aria-label') && !(el.textContent || '').trim()) el.setAttribute('aria-label', text);
}

function adoptTitlesIn(root: ParentNode) {
  root.querySelectorAll('[title]').forEach(adoptTitle);
}

function tooltipTarget(node: EventTarget | null): HTMLElement | null {
  if (!(node instanceof Element)) return null;
  const titled = node.closest('[title]');
  if (titled) adoptTitle(titled);
  const el = node.closest<HTMLElement>('[data-tooltip]');
  return el && el.dataset.tooltip ? el : null;
}

function fill(el: HTMLElement) {
  ensureTip();
  if (!labelEl || !kbdEl) return;
  labelEl.textContent = el.dataset.tooltip || '';
  const key = el.dataset.tooltipKbd;
  kbdEl.textContent = key || '';
  kbdEl.hidden = !key;
}

function position(el: HTMLElement) {
  const node = ensureTip();
  const rect = el.getBoundingClientRect();
  const width = node.offsetWidth;
  const height = node.offsetHeight;
  const preferBottom = el.dataset.tooltipSide === 'bottom';
  const roomAbove = rect.top - GAP - EDGE;
  const roomBelow = window.innerHeight - rect.bottom - GAP - EDGE;
  let side: 'top' | 'bottom' = preferBottom ? 'bottom' : 'top';
  if (side === 'top' && roomAbove < height && roomBelow > roomAbove) side = 'bottom';
  if (side === 'bottom' && roomBelow < height && roomAbove > roomBelow) side = 'top';

  const x = Math.min(Math.max(rect.left + rect.width / 2 - width / 2, EDGE), window.innerWidth - width - EDGE);
  const y = side === 'top' ? rect.top - GAP - height : rect.bottom + GAP;
  node.dataset.side = side;
  node.style.setProperty('--tip-x', `${Math.round(x)}px`);
  node.style.setProperty('--tip-y', `${Math.round(y)}px`);
  // 箭头指向触发器中心；触发器靠边被夹紧时箭头仍对准它
  const arrow = Math.min(Math.max(rect.left + rect.width / 2 - x, 12), Math.max(width - 12, 12));
  node.style.setProperty('--tip-arrow-x', `${Math.round(arrow)}px`);
}

function show(el: HTMLElement) {
  if (!el.isConnected || !el.dataset.tooltip) return;
  const node = ensureTip();
  anchor = el;
  fill(el);
  position(el);
  node.dataset.visible = 'true';
  clearInterval(guardTimer);
  // 触发器被就地替换（如列表即时检索）时不会有 pointerout，轮询兜底收起
  guardTimer = setInterval(() => {
    if (!anchor || !anchor.isConnected || anchor.hidden || (anchor as HTMLButtonElement).disabled) hide();
  }, 250);
}

function hide() {
  clearTimeout(showTimer);
  clearInterval(guardTimer);
  if (tip && tip.dataset.visible === 'true') {
    tip.dataset.visible = 'false';
    lastHiddenAt = performance.now();
  }
  anchor = null;
}

function schedule(el: HTMLElement) {
  if (el === anchor) return;
  clearTimeout(showTimer);
  const isWarm = tip?.dataset.visible === 'true' || performance.now() - lastHiddenAt < WARM_WINDOW;
  if (isWarm) {
    show(el);
    return;
  }
  anchor = null;
  showTimer = setTimeout(() => show(el), SHOW_DELAY);
}

function onPointerOver(event: PointerEvent) {
  if (event.pointerType === 'touch') return;
  const el = tooltipTarget(event.target);
  if (!el) {
    if (anchor || showTimer) hide();
    return;
  }
  schedule(el);
}

function onPointerOut(event: PointerEvent) {
  if (event.pointerType === 'touch') return;
  const to = event.relatedTarget as Node | null;
  const current = anchor ?? (event.target as Element | null)?.closest?.<HTMLElement>('[data-tooltip]');
  if (current && to && current.contains(to)) return;
  hide();
}

function onFocusIn(event: FocusEvent) {
  const el = tooltipTarget(event.target);
  if (!el) return;
  // 鼠标点击产生的聚焦不弹提示，只响应键盘导航
  if (!el.matches(':focus-visible')) return;
  clearTimeout(showTimer);
  show(el);
}

function onFullscreenChange() {
  if (!tip) return;
  hide();
  (document.fullscreenElement ?? document.body).appendChild(tip);
}

/** 安装全站悬浮提示；重复调用无副作用 */
export function initTooltips() {
  if (isInstalled) return;
  isInstalled = true;

  adoptTitlesIn(document);

  document.addEventListener('pointerover', onPointerOver);
  document.addEventListener('pointerout', onPointerOut);
  document.addEventListener('focusin', onFocusIn);
  document.addEventListener('focusout', hide);
  document.addEventListener('pointerdown', hide, true);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hide();
  });
  document.addEventListener('fullscreenchange', onFullscreenChange);
  window.addEventListener('scroll', hide, { passive: true, capture: true });
  window.addEventListener('wheel', hide, { passive: true });
  window.addEventListener('resize', hide, { passive: true });
  window.addEventListener('blur', hide);

  // 脚本动态写入 title 时立即迁移；提示显示期间 data-tooltip 文案变化（如全屏按钮切换）同步刷新
  new MutationObserver((records) => {
    for (const record of records) {
      if (record.type !== 'attributes') continue;
      const target = record.target as HTMLElement;
      if (record.attributeName === 'title') adoptTitle(target);
      else if (target === anchor) {
        if (target.dataset.tooltip) {
          fill(target);
          position(target);
        } else hide();
      }
    }
  }).observe(document.documentElement, {
    subtree: true,
    attributes: true,
    attributeFilter: ['title', 'data-tooltip', 'data-tooltip-kbd'],
  });
}
