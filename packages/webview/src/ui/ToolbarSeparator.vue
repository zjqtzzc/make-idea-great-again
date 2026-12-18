<script setup lang="ts">
defineProps<{ gap?: boolean }>();
</script>

<template>
  <span class="separator" :class="{ gap }" aria-hidden="true" />
</template>

<style scoped>
/* 主轴厚度由 flex-basis 控制，横竖工具栏的交叉轴长度都是 16px。 */
.separator {
  flex: 0 0 1px;
  width: 16px;
  height: 16px;
  margin: 3px;
  background: var(--vscode-panel-border);
}
.gap {
  flex-basis: 6px;
  margin: 0;
  background: transparent;
}
</style>
