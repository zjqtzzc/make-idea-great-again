import { assertNever } from "@dummy-git/shared";

export enum PopupItemKind {
  /** 点了执行，选单选单收起。 */
  Action = "action",
  /** 点了切换开关，选单不收起，可以连着勾几项。 */
  Toggle = "toggle",
  /** 单选项：一组里选一个（比如排序方式）。点了选中它，选单不收起；选中的画 ✓。 */
  Radio = "radio",
  /** 分隔线；带 `label` 就是一节的小标题。 */
  Separator = "separator",
}

export type PopupItem =
  | {
      readonly kind: PopupItemKind.Action;
      readonly label: string;
      readonly disabled?: boolean;
      readonly run: () => void;
    }
  | {
      readonly kind: PopupItemKind.Toggle;
      readonly label: string;
      readonly checked: boolean;
      readonly disabled?: boolean;
      readonly toggle: (on: boolean) => void;
    }
  | {
      readonly kind: PopupItemKind.Radio;
      readonly label: string;
      readonly selected: boolean;
      readonly disabled?: boolean;
      readonly select: () => void;
    }
  | { readonly kind: PopupItemKind.Separator; readonly label?: string };

/** 点了一项之后选单怎么样。 */
export enum PopupClick {
  /** 选单收起。 */
  Close = "close",
  /** 留着。 */
  Stay = "stay",
}

/** 执行选单项并返回是否收起选单。 */
export function clickPopupItem(item: PopupItem): PopupClick {
  switch (item.kind) {
    case PopupItemKind.Action:
      if (item.disabled === true) return PopupClick.Stay;
      item.run();
      return PopupClick.Close;
    case PopupItemKind.Toggle:
      if (item.disabled !== true) item.toggle(!item.checked);
      return PopupClick.Stay;
    case PopupItemKind.Radio:
      if (item.disabled !== true && !item.selected) item.select();
      return PopupClick.Stay;
    case PopupItemKind.Separator:
      return PopupClick.Stay;
    default:
      return assertNever(item, "clickPopupItem");
  }
}
