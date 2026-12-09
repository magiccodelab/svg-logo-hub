// 全局 Command 搜索弹窗交互控制与实时异步检索模块（按需请求 /api/search，随外置客户端 bundle 一次下载长缓存）。

interface SearchApiItem {
  slug: string;
  svgFile: string;
  brandColor: string;
  name: string;
  enName: string;
  categoryName: string;
}

export function initSearchModal(): void {
  const backdrop = document.getElementById('search-modal-backdrop');
  const dialog = document.getElementById('search-modal-dialog');
  const input = document.getElementById('modal-search-input') as HTMLInputElement | null;
  const closeBtn = document.getElementById('modal-close-btn');
  const featuredSec = document.getElementById('modal-featured-section');
  const resultsSec = document.getElementById('modal-results-section');
  const resultsList = document.getElementById('modal-results-list');
  const resultsCount = document.getElementById('modal-results-count');
  const noResults = document.getElementById('modal-no-results');
  const errorSec = document.getElementById('modal-error');
  const spinner = document.getElementById('modal-search-spinner');

  if (!backdrop || !dialog || !input || !featuredSec || !resultsSec || !resultsList || !resultsCount || !noResults || !errorSec) {
    return;
  }

  const modalBackdrop = backdrop;
  const modalDialog = dialog;
  const searchInput = input;
  const featuredSection = featuredSec;
  const resultsSection = resultsSec;
  const resultsContainer = resultsList;
  const resultsCounter = resultsCount;
  const emptySection = noResults;
  const errorSection = errorSec;

  const currentLocale = modalBackdrop.getAttribute('data-locale') || 'zh-CN';
  const localePrefix = modalBackdrop.getAttribute('data-locale-prefix') || '';
  const matchPrefix = modalBackdrop.getAttribute('data-match-prefix') || '';
  const matchSuffix = modalBackdrop.getAttribute('data-match-suffix') || '';

  const SEARCH_DEBOUNCE = 220;
  let isOpen = false;
  let selectedIndex = -1;
  let debounceTimer: ReturnType<typeof setTimeout> | null = null;
  let activeController: AbortController | null = null;
  let requestSeq = 0;
  let composing = false;

  function setSearching(active: boolean) {
    if (spinner) spinner.classList.toggle('hidden', !active);
  }

  function escapeHtml(value: unknown): string {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeBrandColors(hex: string | undefined): { light: string; dark: string } {
    const raw = String(hex == null ? '' : hex).trim();
    const clean = raw.replace(/^#/, '');
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return { light: raw, dark: raw };
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return {
      light: lum > 0.78 ? '#1e293b' : raw,
      dark: lum < 0.28 ? '#f1f5f9' : raw,
    };
  }

  function onBackdropWheel(e: WheelEvent) {
    const scrollContainer = document.getElementById('modal-scroll-container');
    if (scrollContainer && e.target instanceof Node && scrollContainer.contains(e.target)) {
      const isAtTop = scrollContainer.scrollTop <= 0 && e.deltaY < 0;
      const isAtBottom =
        scrollContainer.scrollTop + scrollContainer.clientHeight >= scrollContainer.scrollHeight - 1 &&
        e.deltaY > 0;
      if (isAtTop || isAtBottom) {
        e.preventDefault();
      }
      return;
    }
    e.preventDefault();
  }

  function onBackdropTouchMove(e: TouchEvent) {
    const scrollContainer = document.getElementById('modal-scroll-container');
    if (!scrollContainer || !(e.target instanceof Node) || !scrollContainer.contains(e.target)) {
      e.preventDefault();
    }
  }

  function lockScroll() {
    document.body.classList.add('modal-open');
    modalBackdrop.addEventListener('wheel', onBackdropWheel, { passive: false });
    modalBackdrop.addEventListener('touchmove', onBackdropTouchMove, { passive: false });
  }

  function unlockScroll() {
    document.body.classList.remove('modal-open');
    modalBackdrop.removeEventListener('wheel', onBackdropWheel);
    modalBackdrop.removeEventListener('touchmove', onBackdropTouchMove);
  }

  function syncActiveDescendant() {
    const active = selectedIndex >= 0 ? resultsContainer.querySelector(`[data-index="${selectedIndex}"]`) : null;
    if (active && active.id) searchInput.setAttribute('aria-activedescendant', active.id);
    else searchInput.removeAttribute('aria-activedescendant');
  }

  function showFeatured() {
    selectedIndex = -1;
    featuredSection.classList.remove('hidden');
    resultsSection.classList.add('hidden');
    emptySection.classList.add('hidden');
    errorSection.classList.add('hidden');
    resultsContainer.innerHTML = '';
    searchInput.setAttribute('aria-expanded', 'false');
    searchInput.removeAttribute('aria-activedescendant');
  }

  function showError() {
    selectedIndex = -1;
    featuredSection.classList.add('hidden');
    resultsSection.classList.add('hidden');
    emptySection.classList.add('hidden');
    errorSection.classList.remove('hidden');
    resultsContainer.innerHTML = '';
    searchInput.setAttribute('aria-expanded', 'false');
    searchInput.removeAttribute('aria-activedescendant');
  }

  function showEmpty(query: string) {
    selectedIndex = -1;
    resultsSection.classList.add('hidden');
    errorSection.classList.add('hidden');
    resultsContainer.innerHTML = '';
    searchInput.setAttribute('aria-expanded', 'false');
    searchInput.removeAttribute('aria-activedescendant');
    if (query) {
      featuredSection.classList.add('hidden');
      emptySection.classList.remove('hidden');
    } else {
      featuredSection.classList.remove('hidden');
      emptySection.classList.add('hidden');
    }
  }

  function updateActiveItem(items: NodeListOf<HTMLElement>) {
    items.forEach((it, idx) => {
      const active = idx === selectedIndex;
      it.classList.toggle('bg-surface-2', active);
      it.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) it.scrollIntoView({ block: 'nearest' });
    });
    syncActiveDescendant();
  }

  function renderMatches(query: string, items: SearchApiItem[]) {
    selectedIndex = items.length > 0 ? 0 : -1;

    if (items.length === 0) {
      showEmpty(query);
      return;
    }

    emptySection.classList.add('hidden');
    errorSection.classList.add('hidden');
    featuredSection.classList.add('hidden');
    resultsSection.classList.remove('hidden');
    resultsCounter.textContent = `${matchPrefix}${items.length}${matchSuffix}`;
    searchInput.setAttribute('aria-expanded', 'true');

    resultsContainer.innerHTML = items
      .map((item, idx) => {
        const colors = safeBrandColors(item.brandColor);
        const detailHref = `${localePrefix}/logo/${encodeURIComponent(item.slug)}`;
        return (
          `<a href="${detailHref}" ` +
          `class="modal-result-item flex items-center justify-between gap-2 p-2 rounded-md hover:bg-surface-2 group" ` +
          `role="option" id="modal-option-${idx}" aria-selected="${idx === selectedIndex ? 'true' : 'false'}" ` +
          `data-index="${idx}">` +
          `<div class="flex items-center gap-3 truncate">` +
          `<div class="w-10 h-10 rounded-md logo-viewport-bg flex items-center justify-center p-2 flex-shrink-0">` +
          `<img src="/logos/${encodeURI(item.svgFile)}" alt="" width="24" height="24" class="w-full h-full object-contain pointer-events-none" decoding="async" />` +
          `</div>` +
          `<div class="truncate text-left">` +
          `<div class="brand-title-safe text-body-sm font-semibold truncate" ` +
          `style="--brand-color: ${escapeHtml(item.brandColor)}; --brand-light: ${escapeHtml(colors.light)}; --brand-dark: ${escapeHtml(colors.dark)};">` +
          escapeHtml(item.name) +
          `</div>` +
          `<div class="text-caption text-text-muted truncate">${escapeHtml(item.enName)}</div>` +
          `</div>` +
          `</div>` +
          `<span class="text-[11px] text-text-muted flex-shrink-0">${escapeHtml(item.categoryName)}</span>` +
          `</a>`
        );
      })
      .join('');

    updateActiveItem(resultsContainer.querySelectorAll<HTMLElement>('.modal-result-item'));
  }

  async function runSearch(q: string) {
    const seq = ++requestSeq;
    if (activeController) activeController.abort();
    const controller = new AbortController();
    activeController = controller;

    try {
      const langParam = `&lang=${encodeURIComponent(currentLocale)}`;
      const res = await fetch(`/api/search?limit=20${langParam}&q=${encodeURIComponent(q)}`, {
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`search failed: ${res.status}`);
      const data = (await res.json()) as { items?: SearchApiItem[] };
      if (!data || !Array.isArray(data.items)) throw new Error('unexpected payload');
      if (seq !== requestSeq) return;
      renderMatches(q, data.items);
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      if (seq !== requestSeq) return;
      showError();
    } finally {
      if (seq === requestSeq) setSearching(false);
    }
  }

  function renderResults(query: string) {
    if (debounceTimer) clearTimeout(debounceTimer);
    const q = String(query == null ? '' : query).trim();
    if (!q) {
      requestSeq += 1;
      if (activeController) activeController.abort();
      setSearching(false);
      showFeatured();
      return;
    }
    setSearching(true);
    debounceTimer = setTimeout(() => runSearch(q), SEARCH_DEBOUNCE);
  }

  function openModal() {
    if (isOpen) return;
    isOpen = true;
    modalBackdrop.classList.remove('hidden');
    modalBackdrop.classList.add('flex');
    lockScroll();

    requestAnimationFrame(() => {
      modalDialog.classList.remove('-translate-y-2', 'scale-[0.98]', 'opacity-0');
      modalDialog.classList.add('opacity-100');
      searchInput.focus();
    });
  }

  function closeModal() {
    if (!isOpen) return;
    isOpen = false;
    if (debounceTimer) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
    }
    if (activeController) activeController.abort();
    requestSeq += 1;
    setSearching(false);
    modalDialog.classList.remove('opacity-100');
    modalDialog.classList.add('-translate-y-2', 'scale-[0.98]', 'opacity-0');
    unlockScroll();

    setTimeout(() => {
      if (isOpen) return;
      modalBackdrop.classList.remove('flex');
      modalBackdrop.classList.add('hidden');
      searchInput.value = '';
      showFeatured();
    }, 200);
  }

  window.openSearchModal = openModal;
  window.closeSearchModal = closeModal;

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isOpen) closeModal();
      else openModal();
    } else if (e.key === 'Escape' && isOpen) {
      closeModal();
    }
  });

  searchInput.addEventListener('compositionstart', () => {
    composing = true;
  });
  searchInput.addEventListener('compositionend', () => {
    composing = false;
    renderResults(searchInput.value);
  });
  searchInput.addEventListener('input', () => {
    if (composing) return;
    renderResults(searchInput.value);
  });
  searchInput.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    const items = resultsContainer.querySelectorAll<HTMLElement>('.modal-result-item');
    if (items.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIndex = (selectedIndex + 1) % items.length;
      updateActiveItem(items);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIndex = (selectedIndex - 1 + items.length) % items.length;
      updateActiveItem(items);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && items[selectedIndex]) items[selectedIndex].click();
    }
  });
}

declare global {
  interface Window {
    openSearchModal?: () => void;
    closeSearchModal?: () => void;
  }
}
