import { describe, expect, it } from "vitest";
import { placePopup } from "../popupPlacement.js";

/** webview 400×300；按钮 22×22。 */
const viewport = { width: 400, height: 300 };
const button = (left: number, top: number) => ({ left, top, width: 22, height: 22 });
const menu = { width: 150, height: 100 };

describe("一级选单（按钮下方）", () => {
  it("放得下：按钮正下方，左边对齐，留 2px", () => {
    expect(placePopup(button(10, 10), menu, viewport)).toEqual({
      left: 10,
      top: 34,
    });
  });

  it("下面放不下、上面放得下：翻到按钮上方", () => {
    expect(placePopup(button(10, 250), menu, viewport)).toEqual({
      left: 10,
      top: 148,
    });
  });

  it("右边超出：改成右边和按钮右边对齐；按钮露出左边缘：贴到 0", () => {
    expect(placePopup(button(380, 10), menu, viewport).left).toBe(252);
    expect(placePopup(button(-5, 10), menu, viewport).left).toBe(0);
  });

  it("左右都放不下（比 webview 还宽、或右对齐也越过左边）：贴着右边缘，不小于 0", () => {
    expect(placePopup(button(100, 10), { width: 380, height: 100 }, viewport).left).toBe(20);
    expect(placePopup(button(100, 10), { width: 500, height: 100 }, viewport).left).toBe(0);
  });

  it("上下都放不下：放在空间大的那边并限高", () => {
    const tall = { width: 150, height: 280 };
    // 按钮靠上：下面 300-(42+2)=256，上面 20-2=18
    expect(placePopup(button(10, 20), tall, viewport)).toEqual({
      left: 10,
      top: 44,
      maxHeight: 256,
    });
    // 按钮靠下：下面 300-(262+2)=36，上面 240-2=238
    expect(placePopup(button(10, 240), tall, viewport)).toEqual({
      left: 10,
      top: 0,
      maxHeight: 238,
    });
  });
});
