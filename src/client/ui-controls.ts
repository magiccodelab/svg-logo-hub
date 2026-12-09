// 全站表单与浮层控件：下拉菜单、自定义下拉选择、滑块进度。
// 统一用文档级事件委托，局部 DOM 被就地替换（如列表页即时检索）后无需重新绑定。
//
// 下拉菜单  [data-dropdown] > [data-dropdown-trigger] + [data-dropdown-menu]，菜单项为其中的 a / button
// 下拉选择  [data-select] > select（值的唯一来源，表单与脚本照常读写）+ [data-select-trigger] + [data-select-menu] > [role=option]
// 滑块      input[type=range]，进度写入 --range-progress 供样式绘制已填充部分

const VIEWPORT_GAP = 8;

type Root = HTMLElement;

function isOpen(root: Root): boolean {
  return root.dataset.open === 'true';
}

function triggerOf(root: Root): HTMLElement | null {
  return root.querySelector<HTMLElement>(':scope > [data-dropdown-trigger], :scope > [data-select-trigger]');
}

function menuOf(root: Root): HTMLElement | null {
  return root.querySelector<HTMLElement>(':scope > [data-dropdown-menu], :scope > [data-select-menu]');
}

function itemsOf(menu: HTMLElement): HTMLElement[] {
  return Array.from(menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [role="option"]:not([aria-disabled="true"])'));
}

function currentItem(menu: HTMLElement): HTMLElement | null {
  return menu.querySelector<HTMLElement>('[aria-checked="true"], [aria-current="true"], [aria-selected="true"]');
}

/** 首选方向放不下时翻到另一侧；横向超出视口时整体平移回来 */
function place(root: Root, menu: HTMLElement) {
  const preferred = root.dataset.side === 'top' ? 'top' : 'bottom';
  menu.dataset.side = preferred;
  menu.style.removeProperty('--menu-shift');
  const anchor = root.getBoundingClientRect();
  const height = menu.offsetHeight;
  const spaceBelow = window.innerHeight - anchor.bottom - VIEWPORT_GAP;
  const spaceAbove = anchor.top - VIEWPORT_GAP;
  if (preferred === 'bottom' && height > spaceBelow && spaceAbove > spaceBelow) menu.dataset.side = 'top';
  if (preferred === 'top' && height > spaceAbove && spaceBelow > spaceAbove) menu.dataset.side = 'bottom';

  const rect = menu.getBoundingClientRect();
  let shift = 0;
  if (rect.right > window.innerWidth - VIEWPORT_GAP) shift = window.innerWidth - VIEWPORT_GAP - rect.right;
  if (rect.left + shift < VIEWPORT_GAP) shift = VIEWPORT_GAP - rect.left;
  if (shift) menu.style.setProperty('--menu-shift', `${Math.round(shift)}px`);
}

function open(root: Root, focus: 'current' | 'first' | 'last' | 'none' = 'current') {
  const trigger = triggerOf(root);
  const menu = menuOf(root);
  if (!trigger || !menu || isOpen(root)) return;
  closeAll(root);
  root.dataset.open = 'true';
  trigger.setAttribute('aria-expanded', 'true');
  menu.hidden = false;
  place(root, menu);
  if (focus === 'none') return;
  const items = itemsOf(menu);
  const target = focus === 'first' ? items[0] : focus === 'last' ? items[items.length - 1] : currentItem(menu) || items[0];
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({ block: 'nearest' });
}

function close(root: Root, restoreFocus = false) {
  if (!isOpen(root)) return;
  const trigger = triggerOf(root);
  const menu = menuOf(root);
  delete root.dataset.open;
  trigger?.setAttribute('aria-expanded', 'false');
  if (menu) menu.hidden = true;
  if (restoreFocus) trigger?.focus({ preventScroll: true });
}

function closeAll(except?: Root) {
  document.querySelectorAll<Root>('[data-dropdown][data-open="true"], [data-select][data-open="true"]').forEach((root) => {
    if (root !== except) close(root);
  });
}

function moveFocus(menu: HTMLElement, key: string) {
  const items = itemsOf(menu);
  if (items.length === 0) return;
  const index = items.indexOf(document.activeElement as HTMLElement);
  let next = index;
  // 左右键服务于胶囊式（横向折行）菜单，纵向菜单里等同于下 / 上
  if (key === 'ArrowDown' || key === 'ArrowRight') next = (index + 1) % items.length;
  else if (key === 'ArrowUp' || key === 'ArrowLeft') next = (index - 1 + items.length) % items.length;
  else if (key === 'Home') next = 0;
  else if (key === 'End') next = items.length - 1;
  items[next]?.focus({ preventScroll: true });
  items[next]?.scrollIntoView({ block: 'nearest' });
}

/** 首字母快速定位：连续输入在 600ms 内拼成前缀 */
let typeahead = '';
let typeaheadTimer: ReturnType<typeof setTimeout> | undefined;
function typeaheadFocus(menu: HTMLElement, char: string) {
  typeahead += char.toLowerCase();
  clearTimeout(typeaheadTimer);
  typeaheadTimer = setTimeout(() => (typeahead = ''), 600);
  const match = itemsOf(menu).find((item) => (item.textContent || '').trim().toLowerCase().startsWith(typeahead));
  match?.focus({ preventScroll: true });
}

// ---------------------------------------------------------------
// 下拉选择：自定义外观，值仍由原生 select 承载
// ---------------------------------------------------------------

function syncSelect(root: Root) {
  const select = root.querySelector('select');
  const trigger = root.querySelector<HTMLButtonElement>('[data-select-trigger]');
  if (!select || !trigger) return;
  const valueLabel = trigger.querySelector('[data-select-value]');
  const selected = select.selectedOptions[0];
  if (valueLabel && selected) valueLabel.textContent = selected.textContent;
  trigger.disabled = select.disabled;
  root.querySelectorAll<HTMLElement>('[role="option"]').forEach((option) => {
    option.setAttribute('aria-selected', option.dataset.value === select.value ? 'true' : 'false');
  });
}

function pickOption(root: Root, option: HTMLElement) {
  const select = root.querySelector('select');
  if (!select || option.dataset.value === undefined) return;
  const changed = select.value !== option.dataset.value;
  select.value = option.dataset.value;
  syncSelect(root);
  close(root, true);
  if (changed) {
    select.dispatchEvent(new Event('input', { bubbles: true }));
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

function initSelects(scope: ParentNode = document) {
  scope.querySelectorAll<Root>('[data-select]').forEach((root) => {
    if (root.dataset.selectReady) return;
    root.dataset.selectReady = 'true';
    const select = root.querySelector('select');
    if (!select) return;
    syncSelect(root);
    // 脚本修改 disabled / 选项时同步外观
    new MutationObserver(() => syncSelect(root)).observe(select, { attributes: true, attributeFilter: ['disabled'], childList: true });
    select.addEventListener('change', () => syncSelect(root));
  });
}

// ---------------------------------------------------------------
// 滑块：已填充部分随数值变化
// ---------------------------------------------------------------

function syncRange(input: HTMLInputElement) {
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const value = Number(input.value);
  const progress = max > min ? ((value - min) / (max - min)) * 100 : 0;
  input.style.setProperty('--range-progress', `${Math.min(100, Math.max(0, progress))}%`);
}

function initRanges(scope: ParentNode = document) {
  scope.querySelectorAll<HTMLInputElement>('input[type="range"]').forEach(syncRange);
}

/** 脚本直接改写滑块数值（不会触发 input 事件）后调用，刷新已填充部分 */
export function refreshRanges(scope: ParentNode = document) {
  initRanges(scope);
}

// ---------------------------------------------------------------
// 事件委托
// ---------------------------------------------------------------

function rootFrom(target: EventTarget | null): Root | null {
  return (target as HTMLElement | null)?.closest?.<Root>('[data-dropdown], [data-select]') ?? null;
}

function onClick(event: MouseEvent) {
  const target = event.target as HTMLElement;
  const root = rootFrom(target);
  if (!root) {
    closeAll();
    return;
  }
  const trigger = triggerOf(root);
  if (trigger && trigger.contains(target)) {
    event.preventDefault();
    if (isOpen(root)) close(root);
    else open(root);
    return;
  }
  const menu = menuOf(root);
  if (!menu || !menu.contains(target)) return;
  const option = target.closest<HTMLElement>('[role="option"]');
  if (option && root.hasAttribute('data-select')) {
    pickOption(root, option);
    return;
  }
  // 菜单里的链接与按钮：执行后收起
  if (target.closest('a[href], button')) close(root);
}

function onKeydown(event: KeyboardEvent) {
  const root = rootFrom(event.target);
  if (!root) return;
  const trigger = triggerOf(root);
  const menu = menuOf(root);
  if (!trigger || !menu) return;
  const onTrigger = trigger.contains(event.target as Node);

  if (onTrigger) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      open(root, event.key === 'ArrowDown' ? 'current' : 'last');
    } else if (event.key === 'Escape' && isOpen(root)) {
      event.preventDefault();
      close(root);
    }
    return;
  }

  if (!menu.contains(event.target as Node)) return;
  switch (event.key) {
    case 'ArrowDown':
    case 'ArrowUp':
    case 'ArrowLeft':
    case 'ArrowRight':
    case 'Home':
    case 'End':
      event.preventDefault();
      moveFocus(menu, event.key);
      break;
    case 'Escape':
      event.preventDefault();
      event.stopPropagation();
      close(root, true);
      break;
    case 'Tab':
      close(root);
      break;
    case 'Enter':
    case ' ': {
      const option = (event.target as HTMLElement).closest<HTMLElement>('[role="option"]');
      if (option && root.hasAttribute('data-select')) {
        event.preventDefault();
        pickOption(root, option);
      }
      break;
    }
    default:
      if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) typeaheadFocus(menu, event.key);
  }
}

function onFocusOut(event: FocusEvent) {
  const root = rootFrom(event.target);
  if (!root || !isOpen(root)) return;
  const next = event.relatedTarget as Node | null;
  if (next && !root.contains(next)) close(root);
}

function onInput(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input?.type === 'range') syncRange(input);
}

let isInstalled = false;

/** 安装全站控件行为；重复调用只会初始化新出现的 select 与滑块 */
export function initUiControls(scope: ParentNode = document) {
  initSelects(scope);
  initRanges(scope);
  if (isInstalled) return;
  isInstalled = true;
  document.addEventListener('click', onClick);
  document.addEventListener('keydown', onKeydown);
  document.addEventListener('focusout', onFocusOut);
  document.addEventListener('input', onInput);
  // 只在宽度变化时收起：移动端浏览器地址栏收放只改变高度，不该把菜单关掉
  let lastWidth = window.innerWidth;
  window.addEventListener(
    'resize',
    () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      closeAll();
    },
    { passive: true }
  );
  // 滚动时收起浮在页面内容上的菜单，避免与触发器脱节；菜单自身滚动不受影响
  window.addEventListener(
    'scroll',
    () => document.querySelectorAll<Root>('[data-open="true"]').forEach((root) => {
      const menu = menuOf(root);
      if (menu) place(root, menu);
    }),
    { passive: true }
  );
}
