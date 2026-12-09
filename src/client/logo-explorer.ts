// 探索器客户端模块（首页、分类页与搜索页共用）：即时检索就地替换、排序菜单联动、预览底色偏好与按需复制 SVG。

export function initLogoExplorer(): void {
  const explorerRoot = document.getElementById('explorer-root');
  if (!explorerRoot) return;

  const copiedToastMsg = explorerRoot.getAttribute('data-copied-toast') || '';
  const copyFailedToastMsg = explorerRoot.getAttribute('data-copy-failed-toast') || '';
  const searchInput = document.getElementById('search-input') as HTMLInputElement | null;
  const searchForm = document.getElementById('search-form') as HTMLFormElement | null;
  const searchClear = document.getElementById('search-clear');
  const grid = document.getElementById('logo-grid');
  const statusLive = document.getElementById('search-status');
  const tabs = document.getElementById('category-tabs');

  const TEXT_IDS = ['result-title', 'result-meta', 'hero-title', 'hero-desc', 'hero-badge'];
  const HTML_IDS = ['logo-grid', 'category-tabs', 'sort-slot', 'pagination-slot', 'no-results-slot', 'search-landing'];

  const SEARCH_DEBOUNCE = 320;
  let debounceTimer: ReturnType<typeof setTimeout> | null = null;
  let activeController: AbortController | null = null;
  let requestToken = 0;
  let composing = false;
  let appliedUrl = window.location.pathname + window.location.search;

  function currentQuery(): string {
    return searchInput ? searchInput.value.trim() : '';
  }

  function buildSearchUrl(query: string): string {
    const action = (searchForm && searchForm.getAttribute('action')) || '/';
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    (['category', 'sort', 'order'] as const).forEach((name) => {
      const field = searchForm?.querySelector<HTMLInputElement>(`input[name="${name}"]`);
      if (field && field.value) params.set(name, field.value);
    });
    const qs = params.toString();
    return qs ? `${action}?${qs}` : action;
  }

  function setLoading(isLoading: boolean) {
    if (!grid) return;
    grid.classList.toggle('opacity-60', isLoading);
    grid.setAttribute('aria-busy', isLoading ? 'true' : 'false');
  }

  function toggleClearButton() {
    if (searchClear) searchClear.classList.toggle('hidden', currentQuery() === '');
  }

  function closeSortMenu() {
    const root = document.querySelector('#sort-slot [data-dropdown][data-open="true"]');
    if (!root) return;
    root.removeAttribute('data-open');
    const btn = root.querySelector('[data-dropdown-trigger]');
    const menu = root.querySelector<HTMLElement>('[data-dropdown-menu]');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (menu) menu.hidden = true;
  }

  const stageButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-stage-option]'));
  function syncStageButtons() {
    const current = document.documentElement.getAttribute('data-stage') || 'paper';
    stageButtons.forEach((b) =>
      b.setAttribute('aria-pressed', b.getAttribute('data-stage-option') === current ? 'true' : 'false')
    );
  }
  stageButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-stage-option') || 'paper';
      if (next === 'paper') document.documentElement.removeAttribute('data-stage');
      else document.documentElement.setAttribute('data-stage', next);
      try {
        localStorage.setItem('logo-stage', next);
      } catch {}
      syncStageButtons();
    });
  });
  syncStageButtons();

  function syncTabFade() {
    const curTabs = document.getElementById('category-tabs');
    if (!curTabs) return;
    const max = curTabs.scrollWidth - curTabs.clientWidth;
    curTabs.toggleAttribute('data-fade-start', curTabs.scrollLeft > 2);
    curTabs.toggleAttribute('data-fade-end', max - curTabs.scrollLeft > 2);
  }
  function revealActiveTab() {
    const curTabs = document.getElementById('category-tabs');
    if (!curTabs) return;
    const active = curTabs.querySelector<HTMLElement>('[aria-current="page"]');
    if (!active) return;
    const left = active.offsetLeft - curTabs.clientWidth / 2 + active.clientWidth / 2;
    curTabs.scrollLeft = Math.max(0, left);
    syncTabFade();
  }
  if (tabs) {
    tabs.addEventListener('scroll', syncTabFade, { passive: true });
    window.addEventListener('resize', syncTabFade, { passive: true });
    revealActiveTab();
  }

  function applyFragment(doc: Document) {
    if (!grid) return;
    const activeBefore = document.activeElement;
    const focusedCard =
      activeBefore instanceof Element && grid.contains(activeBefore)
        ? activeBefore.closest('[data-slug]')
        : null;
    const focusedSlug = focusedCard ? focusedCard.getAttribute('data-slug') : null;
    const focusWasCopy = Boolean(
      activeBefore instanceof Element && activeBefore.classList.contains('copy-svg-action')
    );

    HTML_IDS.forEach((id) => {
      const target = document.getElementById(id);
      const source = doc.getElementById(id);
      if (target && source) target.innerHTML = source.innerHTML;
    });
    TEXT_IDS.forEach((id) => {
      const target = document.getElementById(id);
      const source = doc.getElementById(id);
      if (target && source) target.textContent = source.textContent;
    });

    const modeSource = doc.getElementById('explorer-root')?.getAttribute('data-explorer-mode');
    if (modeSource) explorerRoot?.setAttribute('data-explorer-mode', modeSource);

    if (doc.title) document.title = doc.title;
    const meta = document.getElementById('result-meta');
    if (statusLive && meta && meta.textContent) statusLive.textContent = meta.textContent.trim();
    revealActiveTab();

    if (focusedSlug) {
      const card = Array.from(grid.querySelectorAll('[data-slug]')).find(
        (el) => el.getAttribute('data-slug') === focusedSlug
      );
      const target = focusWasCopy
        ? card?.querySelector<HTMLElement>('.copy-svg-action')
        : card?.querySelector<HTMLElement>('a');
      if (target) target.focus({ preventScroll: true });
    }
  }

  async function runLiveSearch(query: string): Promise<boolean> {
    const url = buildSearchUrl(query);
    const token = ++requestToken;
    if (activeController) activeController.abort();
    closeSortMenu();
    if (url === appliedUrl) {
      setLoading(false);
      return true;
    }

    const controller = new AbortController();
    activeController = controller;
    setLoading(true);

    try {
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { 'X-Requested-With': 'fetch' },
      });
      if (!res.ok) throw new Error(`search failed: ${res.status}`);
      const html = await res.text();
      if (token !== requestToken) return true;
      applyFragment(new DOMParser().parseFromString(html, 'text/html'));
      appliedUrl = url;
      window.history.replaceState(null, '', url);
      return true;
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return true;
      if (statusLive) statusLive.textContent = copyFailedToastMsg;
      if (window.showToast) window.showToast(copyFailedToastMsg);
      return false;
    } finally {
      if (token === requestToken) setLoading(false);
    }
  }

  function scheduleLiveSearch() {
    if (debounceTimer) clearTimeout(debounceTimer);
    const query = currentQuery();
    if (!query) {
      void runLiveSearch('');
      return;
    }
    debounceTimer = setTimeout(() => {
      void runLiveSearch(query);
    }, SEARCH_DEBOUNCE);
  }

  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
      e.preventDefault();
      searchInput?.focus();
    }
  });

  if (searchInput) {
    searchInput.addEventListener('compositionstart', () => {
      composing = true;
    });
    searchInput.addEventListener('compositionend', () => {
      composing = false;
      scheduleLiveSearch();
      toggleClearButton();
    });
    searchInput.addEventListener('input', () => {
      if (composing) return;
      scheduleLiveSearch();
      toggleClearButton();
    });
  }

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      if (!searchInput) return;
      searchInput.value = '';
      toggleClearButton();
      searchInput.focus();
      if (debounceTimer) clearTimeout(debounceTimer);
      void runLiveSearch('');
    });
  }

  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (debounceTimer) clearTimeout(debounceTimer);
      const query = currentQuery();
      void runLiveSearch(query).then((ok) => {
        if (!ok) window.location.href = buildSearchUrl(query);
      });
    });
  }

  document.addEventListener('click', (e) => {
    const targetEl = e.target instanceof Element ? e.target : null;
    const link = targetEl ? targetEl.closest<HTMLElement>('[data-quick-query]') : null;
    if (!link || !searchInput || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    searchInput.value = link.getAttribute('data-quick-query') || '';
    toggleClearButton();
    if (debounceTimer) clearTimeout(debounceTimer);
    void runLiveSearch(currentQuery());
  });

  toggleClearButton();

  document.addEventListener('click', async (e) => {
    const targetEl = e.target instanceof Element ? e.target : null;
    const btn = targetEl ? targetEl.closest('.copy-svg-action') : null;
    if (!btn || !grid || !grid.contains(btn)) return;
    e.preventDefault();
    e.stopPropagation();
    const slug = btn.getAttribute('data-slug');
    if (!slug) return;
    try {
      const res = await fetch(`/api/logos/${encodeURIComponent(slug)}?include=svg`);
      if (!res.ok) throw new Error('request failed');
      const data = (await res.json()) as { logo?: { svgContent?: string } };
      const svg = data?.logo?.svgContent;
      if (!svg || !window.copyText) throw new Error('missing svg');
      await window.copyText(svg);
      window.showToast?.(copiedToastMsg);
    } catch {
      window.showToast?.(copyFailedToastMsg);
    }
  });
}
