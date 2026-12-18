<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { codicon, IconSize } from "../logic/icons.js";
import { clickPopupItem, PopupClick, type PopupItem, PopupItemKind } from "../logic/popupMenu.js";
import { type Placement, placePopup, type Rect } from "../logic/popupPlacement.js";
import Icon from "./Icon.vue";

const props = defineProps<{ items: readonly PopupItem[]; anchor: Rect }>();
const emit = defineEmits<{ close: [] }>();

function onClick(item: PopupItem): void {
  if (clickPopupItem(item) === PopupClick.Close) emit("close");
}

const box = ref<HTMLElement>();
const placement = ref<Placement>();

onMounted(() => {
  if (box.value === undefined) return;
  placement.value = placePopup(
    props.anchor,
    { width: box.value.offsetWidth, height: box.value.offsetHeight },
    { width: window.innerWidth, height: window.innerHeight },
  );
});

const style = computed(() =>
  placement.value === undefined
    ? { left: "0px", top: "0px", visibility: "hidden" as const }
    : {
        left: `${placement.value.left}px`,
        top: `${placement.value.top}px`,
        ...(placement.value.maxHeight === undefined
          ? {}
          : { maxHeight: `${placement.value.maxHeight}px` }),
      },
);
</script>

<template>
  <div ref="box" class="popup" data-popup :style="style" @contextmenu.prevent>
    <template v-for="(item, index) in items" :key="index">
      <div v-if="item.kind === PopupItemKind.Separator" :class="['separator', { first: index === 0 }]">
        <span v-if="item.label !== undefined" class="section">{{ item.label }}</span>
      </div>
      <div v-else class="item" :class="{ disabled: item.disabled }" @click="onClick(item)">
        <span class="check">
          <Icon
            v-if="
              (item.kind === PopupItemKind.Toggle && item.checked) ||
              (item.kind === PopupItemKind.Radio && item.selected)
            "
            :icon="codicon('check')"
            :size="IconSize.Inline"
          />
        </span>
        <span class="label">{{ item.label }}</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
/* 颜色、阴影用主题给菜单的那几样（`menu.*`、`widget.shadow`）。 */
.popup {
  position: fixed;
  box-sizing: border-box;
  z-index: 100;
  min-width: 160px;
  overflow-y: auto;
  padding: 4px 0;
  border: 1px solid var(--vscode-menu-border, transparent);
  border-radius: 5px;
  background: var(--vscode-menu-background);
  color: var(--vscode-menu-foreground);
  box-shadow: 0 2px 8px var(--vscode-widget-shadow);
  user-select: none;
}
.item {
  display: flex;
  align-items: center;
  height: 24px;
  margin: 0 4px;
  padding: 0 6px 0 2px;
  border-radius: 3px;
  white-space: nowrap;
  cursor: default;
}
.item:hover:not(.disabled) {
  background: var(--vscode-menu-selectionBackground);
  color: var(--vscode-menu-selectionForeground);
}
.item.disabled {
  opacity: 0.4;
}
/* 勾的那一列每行都占着，有勾没勾的文字都对齐。 */
.check {
  display: flex;
  justify-content: center;
  width: 20px;
  flex: none;
}
.label {
  flex: 1;
}
.separator {
  margin: 4px 10px;
  border-top: 1px solid var(--vscode-menu-separatorBackground);
}
.separator.first {
  margin-top: 0;
  border-top: none;
}
.section {
  display: block;
  padding-top: 4px;
  color: var(--vscode-descriptionForeground);
  font-size: 0.9em;
}
</style>
