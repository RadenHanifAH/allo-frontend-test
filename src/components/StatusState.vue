<template>
  <div
    v-if="loading"
    class="d-flex flex-column align-center justify-center py-12"
  >
    <v-progress-circular color="primary" indeterminate size="48" />
    <p class="text-body-1 text-medium-emphasis mt-4">{{ loadingText }}</p>
  </div>

  <v-alert
    v-else-if="error"
    border="start"
    class="my-6"
    color="error"
    type="error"
    variant="tonal"
  >
    <div
      class="d-flex flex-column flex-sm-row align-sm-center justify-space-between ga-4"
    >
      <div>
        <div class="text-subtitle-1 font-weight-bold">Something went wrong</div>
        <div class="text-body-2">{{ error }}</div>
      </div>
      <v-btn
        color="error"
        prepend-icon="mdi-refresh"
        variant="elevated"
        @click="$emit('retry')"
      >
        Retry
      </v-btn>
    </div>
  </v-alert>

  <div v-else-if="empty" class="text-center py-12">
    <v-icon color="grey" icon="mdi-rocket-outline" size="56" />
    <p class="text-h6 text-medium-emphasis mt-3">{{ emptyText }}</p>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    loading?: boolean;
    error?: string | null;
    empty?: boolean;
    loadingText?: string;
    emptyText?: string;
  }>(),
  {
    loading: false,
    error: null,
    empty: false,
    loadingText: "Loading rocket data...",
    emptyText: "No rockets found.",
  },
);

defineEmits<{
  retry: [];
}>();
</script>
