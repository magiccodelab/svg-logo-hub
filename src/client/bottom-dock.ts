// 底部浮动胶囊控制模块：滚动方向避让、回到顶部与宽屏提示词轮播。

export function initBottomDock(): void {
  const dock = document.getElementById('bottom-floating-search');
  if (!dock) return;
  const dockEl = dock;
  const searchBtn = document.getElementById('dock-search-btn');
  const topBtn = document.getElementById('dock-top-btn') as HTMLButtonElement | null;
  const placeholderEl = document.getElementById('bottom-search-placeholder');

  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      window.openSearchModal?.();
    });
  }

  const prefersReducedMotion = Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  if (topBtn) {
    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  function isMenuOpen(): boolean {
    return Boolean(dockEl.querySelector('[data-dropdown][data-open="true"]'));
  }

  let lastY = window.scrollY;
  let ticking = false;
  let idleTimer: ReturnType<typeof setTimeout> | null = null;
  const TOP_ZONE = 120;
  const SHOW_TOP_BTN_AFTER = 640;

  function setHidden(hidden: boolean) {
    let nextHidden = hidden;
    if ((document.activeElement && dockEl.contains(document.activeElement)) || isMenuOpen()) {
      nextHidden = false;
    }
    const next = nextHidden ? 'true' : 'false';
    if (dockEl.getAttribute('data-hidden') !== next) dockEl.setAttribute('data-hidden', next);
  }

  function update() {
    ticking = false;
    const y = window.scrollY;
    const delta = y - lastY;
    if (y < TOP_ZONE) setHidden(false);
    else if (delta > 6) setHidden(true);
    else if (delta < -6) setHidden(false);
    if (Math.abs(delta) > 6) lastY = y;
    if (topBtn) topBtn.disabled = y <= SHOW_TOP_BTN_AFTER;
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      setHidden(false);
      lastY = window.scrollY;
    }, 600);
  }

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true }
  );
  update();

  let prompts: string[] = [];
  try {
    prompts = JSON.parse(dockEl.getAttribute('data-prompts') || '[]') as string[];
  } catch {}
  const wideText = placeholderEl?.querySelector<HTMLElement>('.sm\\:inline');
  if (!placeholderEl || !wideText || !Array.isArray(prompts) || prompts.length === 0 || prefersReducedMotion) {
    return;
  }
  const holder = placeholderEl;
  let promptIndex = -1;
  setInterval(() => {
    if (document.hidden || dockEl.getAttribute('data-hidden') === 'true') return;
    promptIndex = (promptIndex + 1) % prompts.length;
    holder.style.opacity = '0';
    setTimeout(() => {
      wideText.textContent = prompts[promptIndex];
      holder.style.opacity = '1';
    }, 200);
  }, 4500);
}
