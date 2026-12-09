export type PaginationItem = number | 'ellipsis-left' | 'ellipsis-right';

/**
 * 构造语义化、无冗余的分页页码列表
 * 始终保证首页与单一尾页（如 161，绝不出现 160 与 161 双尾页），中间通过省略号平滑过渡
 */
export function buildPaginationItems(current: number, total: number): PaginationItem[] {
  if (total <= 1) return [];
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages = new Set<number>();
  pages.add(1);
  pages.add(total);

  for (let i = current - 1; i <= current + 1; i++) {
    if (i >= 1 && i <= total) {
      pages.add(i);
    }
  }

  // 靠左时的平滑补全：展示 1, 2, 3, 4 ... total
  if (current <= 3) {
    pages.add(2);
    pages.add(3);
    pages.add(4);
  }

  // 靠右时的平滑补全：展示 1 ... total-3, total-2, total-1, total
  if (current >= total - 2) {
    pages.add(total - 3);
    pages.add(total - 2);
    pages.add(total - 1);
  }

  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const items: PaginationItem[] = [];
  let prev = 0;

  for (const p of sorted) {
    if (prev && p - prev > 1) {
      items.push(p === total ? 'ellipsis-right' : 'ellipsis-left');
    }
    items.push(p);
    prev = p;
  }

  return items;
}
