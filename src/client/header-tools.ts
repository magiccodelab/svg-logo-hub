// 顶栏工具区：主题开关与语言菜单的交互（设计语言与逻辑移植自 tintdex）。
//
// 主题开关  支持 View Transitions 的浏览器里，新主题从点击处以圆形向外铺开；
//           不支持或开启「减少动态效果」时直接切换。首次访问跟随系统，用户选择后记住，
//           此后不再响应系统主题变化。滑块位置完全由 [data-theme] 的 CSS 决定，首屏前即正确。
// 语言菜单  切换语言时保留当前查询串（?q=、sort 等），避免用户的检索条件丢失。

const THEME_STORAGE_KEY = 'theme';
const REVEAL_MS = 560;
const REVEAL_EASING = 'cubic-bezier(0.32, 0.72, 0, 1)';

type Mode = 'light' | 'dark';

function currentMode(): Mode {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function applyMode(mode: Mode) {
  document.documentElement.dataset.theme = mode;
  const meta = document.getElementById('meta-theme-color');
  if (meta) meta.setAttribute('content', meta.getAttribute(`data-${mode}`) || meta.getAttribute('content') || '');
}

function persistMode(mode: Mode) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // 隐私模式可能禁用存储；本次访问内选择仍然生效
  }
}

/** 切换期间关闭全局过渡：新状态截图必须是最终配色，不能停在 140ms 过渡的中途 */
function releaseTransitions() {
  const root = document.documentElement;
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')));
}

function revealFrom(origin: { x: number; y: number }, commit: () => void) {
  const root = document.documentElement;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || typeof document.startViewTransition !== 'function') {
    document.documentElement.classList.add('theme-switching');
    commit();
    releaseTransitions();
    return;
  }

  const { x, y } = origin;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.dataset.themeSwitching = '';
  root.classList.add('theme-switching');
  const transition = document.startViewTransition(commit);
  transition.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: REVEAL_MS, easing: REVEAL_EASING, pseudoElement: '::view-transition-new(root)' }
      )
    )
    .catch(() => {
      // 过渡被跳过时 commit 仍会执行，只是少了动画
    });
  transition.finished.finally(() => {
    delete root.dataset.themeSwitching;
    root.classList.remove('theme-switching');
  });
}

function initThemeToggle() {
  const button = document.getElementById('theme-toggle');
  if (!button) return;

  button.addEventListener('click', (event) => {
    const next: Mode = currentMode() === 'dark' ? 'light' : 'dark';
    const rect = button.getBoundingClientRect();
    // 键盘触发的点击坐标为 0,0，此时从开关本身展开
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;
    revealFrom({ x, y }, () => {
      applyMode(next);
      persistMode(next);
    });
  });

  // 没有显式选择时跟随系统
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
    let hasChoice = false;
    try {
      hasChoice = Boolean(localStorage.getItem(THEME_STORAGE_KEY));
    } catch {
      hasChoice = false;
    }
    if (!hasChoice) applyMode(event.matches ? 'dark' : 'light');
  });
}

function initLanguageLinks() {
  const menu = document.getElementById('lang-switcher-menu');
  if (!menu) return;
  const links = Array.from(menu.querySelectorAll<HTMLAnchorElement>('a[data-lang-href]'));
  const sync = () => {
    for (const link of links) link.href = `${link.dataset.langHref}${location.search}`;
  };
  // 菜单展开前同步一次；列表即时检索会用 history.replaceState 改写地址栏，所以不能只在加载时算
  document.getElementById('lang-switcher-btn')?.addEventListener('click', sync);
  document.getElementById('lang-switcher-btn')?.addEventListener('keydown', sync);
}

export function initHeaderTools() {
  initThemeToggle();
  initLanguageLinks();
}
