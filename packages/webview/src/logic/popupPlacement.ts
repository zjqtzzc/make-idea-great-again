export interface Rect {
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
}

export interface Size {
  readonly width: number;
  readonly height: number;
}

/** 浮层的左上角，以及要压低时的高度上限（放得下时缺席）。 */
export interface Placement {
  readonly left: number;
  readonly top: number;
  readonly maxHeight?: number;
}

const GAP = 2;

/** 优先左对齐，越界时尝试右对齐，仍放不下就贴边。 */
function alignLeft(anchor: Rect, width: number, viewportWidth: number): number {
  if (anchor.left + width <= viewportWidth) return Math.max(0, anchor.left);
  const rightAligned = anchor.left + anchor.width - width;
  return rightAligned >= 0 ? rightAligned : Math.max(0, viewportWidth - width);
}

/** 优先在按钮下方打开。上下都放不下时，选择空间较大的一侧并限高。 */
export function placePopup(anchor: Rect, popup: Size, viewport: Size): Placement {
  const left = alignLeft(anchor, popup.width, viewport.width);
  const top = anchor.top + anchor.height + GAP;
  const below = viewport.height - top;
  const above = anchor.top - GAP;
  if (popup.height <= below) return { left, top };
  if (popup.height <= above) return { left, top: above - popup.height };
  return below >= above ? { left, top, maxHeight: below } : { left, top: 0, maxHeight: above };
}
