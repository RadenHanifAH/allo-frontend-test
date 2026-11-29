<template>
  <v-text-field
    :model-value="modelValue"
    clearable
    density="comfortable"
    hide-details
    label="Filter rockets by name or description"
    placeholder="e.g., Falcon 9, Starship..."
    prepend-inner-icon="mdi-magnify"
    variant="outlined"
    @update:model-value="$emit('update:modelValue', $event ?? '')"
  />
</template>

<script setup lang="ts">
defineProps<{
  modelValue: string;
}>();

defineEmits<{
  "update:modelValue": [value: string];
}>();
</script>
