import { describe, expect, test } from 'bun:test';
import {
  MAX_SCALE,
  MIN_SCALE,
  ZOOM_STEP,
  clampPan,
  formatPercent,
  identityView,
  pinch,
  toggleZoom,
  wheelFactor,
  zoomAt,
  zoomStep,
  zoomTo,
} from '../src/client/viewport';

describe('画布缩放：滚轮倍率', () => {
  test('鼠标滚轮一格只做温和缩放，向上放大、向下缩小', () => {
    const zoomIn = wheelFactor(-100);
    const zoomOut = wheelFactor(100);
    expect(zoomIn).toBeGreaterThan(1.1);
    expect(zoomIn).toBeLessThan(1.2);
    expect(zoomOut).toBeLessThan(1);
    // 指数映射：上下各滚一格回到原倍率
    expect(zoomIn * zoomOut).toBeCloseTo(1, 10);
  });

  test('触控板小幅滑动对应很小的变化，可以只放大一点点', () => {
    const factor = wheelFactor(-4);
    expect(factor).toBeGreaterThan(1);
    expect(factor).toBeLessThan(1.01);
  });

  test('行模式与页模式先换算成像素，并限制单次最大倍率', () => {
    expect(wheelFactor(-3, 1)).toBeCloseTo(wheelFactor(-48), 10);
    expect(wheelFactor(-1, 2)).toBeLessThanOrEqual(1.5);
    expect(wheelFactor(1, 2)).toBeGreaterThanOrEqual(1 / 1.5);
  });

  test('触控板捏合（ctrlKey）灵敏度更高，避免手势不跟手', () => {
    expect(wheelFactor(-10, 0, true)).toBeGreaterThan(wheelFactor(-10, 0, false));
  });
});

describe('画布缩放：锚点与边界', () => {
  test('以光标为锚点缩放时，光标下的内容保持不动', () => {
    const point = { x: 120, y: -40 };
    const view = zoomAt(identityView(), 2, point);
    // 内容点 c 的屏幕位置 = c * scale + offset；锚点对应的内容点在缩放前后屏幕位置一致
    const contentX = (point.x - 0) / 1;
    expect(contentX * view.scale + view.x).toBeCloseTo(point.x, 10);
    const contentY = (point.y - 0) / 1;
    expect(contentY * view.scale + view.y).toBeCloseTo(point.y, 10);
  });

  test('倍率限制在上下限之间', () => {
    expect(zoomTo(identityView(), 100).scale).toBe(MAX_SCALE);
    expect(zoomTo(identityView(), 0.01).scale).toBe(MIN_SCALE);
  });

  test('按钮缩放按固定倍率，往返后吸附回 100%', () => {
    const up = zoomStep(identityView(), 1);
    expect(up.scale).toBeCloseTo(ZOOM_STEP, 10);
    const back = zoomStep(up, -1);
    expect(back.scale).toBe(1);
  });

  test('平移范围限制在画布内，放大后范围随倍率扩大', () => {
    const stage = { width: 400, height: 300 };
    expect(clampPan({ scale: 1, x: 999, y: -999 }, stage)).toEqual({ scale: 1, x: 200, y: -150 });
    expect(clampPan({ scale: 2, x: 999, y: 0 }, stage).x).toBe(400);
  });

  test('双击在 100% 时放大到 2 倍，再次双击复位', () => {
    const zoomed = toggleZoom(identityView(), { x: 50, y: 50 });
    expect(zoomed.scale).toBe(2);
    expect(toggleZoom(zoomed, { x: 0, y: 0 })).toEqual(identityView());
  });

  test('两指张开放大并跟随中点移动', () => {
    const view = pinch(identityView(), { x: -10, y: 0 }, { x: 10, y: 0 }, { x: -20, y: 5 }, { x: 20, y: 5 });
    expect(view.scale).toBeCloseTo(2, 10);
    expect(view.y).toBeCloseTo(5, 10);
  });

  test('百分比取整显示', () => {
    expect(formatPercent(1.256)).toBe('126%');
  });
});
