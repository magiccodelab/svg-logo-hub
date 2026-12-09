// 横向滚动条带（分类页签、分页）的鼠标拖动。
// 触屏由浏览器原生滑动处理；这里补上没有横向滚轮的鼠标用户。
// 用文档级事件委托，容器被就地替换后无需重新绑定。给容器加 data-drag-scroll 即可启用。

const DRAG_THRESHOLD = 4;

export function initDragScroll() {
  let el: HTMLElement | null = null;
  let startX = 0;
  let startScroll = 0;
  let dragging = false;

  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const target = (event.target as Element | null)?.closest<HTMLElement>('[data-drag-scroll]');
    if (!target || target.scrollWidth <= target.clientWidth) return;
    el = target;
    startX = event.clientX;
    startScroll = target.scrollLeft;
    dragging = false;
  });

  document.addEventListener('pointermove', (event) => {
    if (!el) return;
    const dx = event.clientX - startX;
    if (!dragging) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      dragging = true;
      el.dataset.dragging = 'true';
    }
    el.scrollLeft = startScroll - dx;
  });

  const end = () => {
    if (!el) return;
    const finished = el;
    el = null;
    if (!dragging) return;
    // 拖动结束时浏览器仍会补发 click，吞掉它以免误触页签或页码
    const swallow = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
    };
    finished.addEventListener('click', swallow, { capture: true, once: true });
    setTimeout(() => {
      finished.removeEventListener('click', swallow, true);
      delete finished.dataset.dragging;
    }, 0);
    dragging = false;
  };
  document.addEventListener('pointerup', end);
  document.addEventListener('pointercancel', end);

  // 拖动中不选中文字，也不触发链接的原生拖拽
  document.addEventListener('dragstart', (event) => {
    if ((event.target as Element | null)?.closest('[data-drag-scroll]')) event.preventDefault();
  });
}
