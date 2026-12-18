<script setup lang="ts">
import type { IconRef } from "../logic/icons.js";
import Icon from "./Icon.vue";

/**
 * 工具按钮。`vscode-toolbar-button` 只认 codicon、也没有 `disabled`，所以自己做一个，
 * 样式照它：22px 见方、悬停用主题的悬停背景、圆角。图标两种来源都行（`IconRef`）。
 * `title` 是鼠标悬停时的提示文字。
 */
interface Props {
  icon: IconRef;
  title: string;
  disabled?: boolean;
  color?: "blue" | "green";
  pressed?: boolean | undefined;
}

withDefaults(defineProps<Props>(), {
  // 普通按钮省略 aria-pressed，只有切换按钮才区分 true 和 false。
  pressed: undefined,
});
</script>

<template>
  <button
    type="button"
    class="tool"
    :class="color"
    :title="title"
    :disabled="disabled"
    :aria-pressed="pressed"
  >
    <Icon :icon="icon" />
  </button>
</template>

<style scoped>
.tool {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: none;
  border-radius: 5px;
  background: none;
  color: var(--vscode-icon-foreground);
  cursor: pointer;
}
.blue {
  color: var(--vscode-charts-blue);
}
.green {
  color: var(--vscode-charts-green);
}
.tool:hover:not(:disabled, [aria-pressed="true"]) {
  background: var(--vscode-toolbar-hoverBackground);
}
.tool[aria-pressed="true"] {
  background: var(--vscode-inputOption-activeBackground);
  color: var(--vscode-inputOption-activeForeground);
  outline: 1px solid var(--vscode-inputOption-activeBorder);
  outline-offset: -1px;
}
.tool[aria-pressed="true"]:hover:not(:disabled) {
  box-shadow: inset 0 0 0 2px var(--vscode-toolbar-hoverBackground);
}
.tool:focus-visible {
  outline: 1px solid var(--vscode-focusBorder);
  outline-offset: -1px;
}
.tool:disabled {
  opacity: 0.4;
  cursor: default;
}
</style>
