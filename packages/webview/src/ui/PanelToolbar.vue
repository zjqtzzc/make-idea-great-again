<script setup lang="ts">
defineProps<{ vertical?: boolean }>();
</script>

<template>
  <div class="toolbar" :class="{ vertical }">
    <slot />
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  align-items: center;
  gap: 2px;
}
.toolbar:not(.vertical) {
  padding: 2px 8px;
  border-bottom: 1px solid var(--vscode-sideBarSectionHeader-border, transparent);
}
.vertical {
  flex: none;
  flex-direction: column;
  padding: 4px 2px;
  border-right: 1px solid var(--vscode-panel-border);
}
</style>
