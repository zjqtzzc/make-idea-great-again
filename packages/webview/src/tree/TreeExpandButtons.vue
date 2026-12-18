<script setup lang="ts">
import { AppIcon, appIcon } from "../logic/icons.js";
import ToolButton from "../ui/ToolButton.vue";

defineProps<{ disabled: boolean }>();
const emit = defineEmits<{ expand: []; collapse: [] }>();
</script>

<template>
  <ToolButton
    :icon="appIcon(AppIcon.ExpandAll)"
    title="Expand All"
    :disabled="disabled"
    @click="emit('expand')"
  />
  <ToolButton
    :icon="appIcon(AppIcon.CollapseAll)"
    title="Collapse All"
    :disabled="disabled"
    @click="emit('collapse')"
  />
</template>
