// 详情页画布的缩放与平移数学（纯函数，便于单测）。
// 坐标以画布中心为原点、CSS 像素为单位；内容层按 `translate3d(x, y, 0) scale(scale)` 绕中心绘制，
// 因此内容点 c 在屏幕上的位置是 c * scale + (x, y)。

export type View = { scale: number; x: number; y: number };
export type Point = { x: number; y: number };
export type Size = { width: number; height: number };

export const MIN_SCALE = 0.25;
export const MAX_SCALE = 8;
/** 按钮与快捷键每次缩放的倍率：连续点击按几何级数变化，每一档的视觉变化一致 */
export const ZOOM_STEP = 1.25;

/**
 * 滚轮灵敏度：普通鼠标一格（约 100px）≈ 14%，触控板双指滑动按像素连续变化。
 * 触控板捏合在浏览器里表现为 ctrlKey + 很小的 deltaY，需要更高的灵敏度才跟手。
 */
const WHEEL_SENSITIVITY = 0.0015;
const PINCH_SENSITIVITY = 0.01;
const LINE_PX = 16;
const PAGE_PX = 800;
/** 单次滚轮事件的倍率上限，防止高精度滚轮或系统加速一次跳得过猛 */
const MAX_WHEEL_FACTOR = 1.5;
/** 接近 100% 时吸附，避免停在 98%、103% 这类数值 */
const SNAP_EPSILON = 0.02;

export function clampScale(scale: number): number {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));
}

function snap(scale: number): number {
  return Math.abs(scale - 1) < SNAP_EPSILON ? 1 : scale;
}

export function identityView(): View {
  return { scale: 1, x: 0, y: 0 };
}

export function isIdentity(view: View): boolean {
  return view.scale === 1 && view.x === 0 && view.y === 0;
}

/** 以 point 为锚点把倍率乘以 factor：锚点下的内容保持不动 */
export function zoomAt(view: View, factor: number, point: Point = { x: 0, y: 0 }): View {
  const scale = clampScale(view.scale * factor);
  const ratio = scale / view.scale;
  return { scale, x: point.x - (point.x - view.x) * ratio, y: point.y - (point.y - view.y) * ratio };
}

/** 设定绝对倍率，默认以画布中心为锚点 */
export function zoomTo(view: View, scale: number, point: Point = { x: 0, y: 0 }): View {
  return zoomAt(view, clampScale(scale) / view.scale, point);
}

/** 按钮或快捷键的一档缩放，以画布中心为锚点；落在 100% 附近时吸附到 100% */
export function zoomStep(view: View, direction: 1 | -1): View {
  const next = zoomAt(view, direction === 1 ? ZOOM_STEP : 1 / ZOOM_STEP);
  const snapped = snap(next.scale);
  return snapped === next.scale ? next : zoomTo(view, snapped);
}

/**
 * 单次滚轮事件对应的倍率。行、页模式（Firefox、部分鼠标）先换算成像素；
 * 指数映射让触控板细腻连续、鼠标每格变化一致，并限制单次最大倍率。
 */
export function wheelFactor(deltaY: number, deltaMode = 0, isPinch = false): number {
  const pixels = deltaMode === 1 ? deltaY * LINE_PX : deltaMode === 2 ? deltaY * PAGE_PX : deltaY;
  const factor = Math.exp(-pixels * (isPinch ? PINCH_SENSITIVITY : WHEEL_SENSITIVITY));
  return Math.min(MAX_WHEEL_FACTOR, Math.max(1 / MAX_WHEEL_FACTOR, factor));
}

export function panBy(view: View, dx: number, dy: number): View {
  return { scale: view.scale, x: view.x + dx, y: view.y + dy };
}

/**
 * 两指手势：按指间距离变化缩放（锚点为上一帧两指中点），再跟随中点移动。
 */
export function pinch(view: View, prevA: Point, prevB: Point, nextA: Point, nextB: Point): View {
  const prevDistance = Math.hypot(prevB.x - prevA.x, prevB.y - prevA.y);
  const nextDistance = Math.hypot(nextB.x - nextA.x, nextB.y - nextA.y);
  const factor = prevDistance > 0 ? nextDistance / prevDistance : 1;
  const prevMid = { x: (prevA.x + prevB.x) / 2, y: (prevA.y + prevB.y) / 2 };
  const nextMid = { x: (nextA.x + nextB.x) / 2, y: (nextA.y + nextB.y) / 2 };
  return panBy(zoomAt(view, factor, prevMid), nextMid.x - prevMid.x, nextMid.y - prevMid.y);
}

/**
 * 限制平移范围：内容中心最多移到画布边缘，避免把标志拖出视野后找不回来。
 * 放大后可移动范围随倍率扩大，保证能看到放大后的每个角落。
 */
export function clampPan(view: View, stage: Size): View {
  const limitX = (stage.width / 2) * Math.max(1, view.scale);
  const limitY = (stage.height / 2) * Math.max(1, view.scale);
  const x = Math.min(limitX, Math.max(-limitX, view.x));
  const y = Math.min(limitY, Math.max(-limitY, view.y));
  return x === view.x && y === view.y ? view : { scale: view.scale, x, y };
}

/** 双击：在 100% 时放大到 2 倍（以双击点为锚点），其余情况回到适应画布 */
export function toggleZoom(view: View, point: Point): View {
  return isIdentity(view) || Math.abs(view.scale - 1) < SNAP_EPSILON ? zoomTo(identityView(), 2, point) : identityView();
}

export function formatPercent(scale: number): string {
  return `${Math.round(scale * 100)}%`;
}
