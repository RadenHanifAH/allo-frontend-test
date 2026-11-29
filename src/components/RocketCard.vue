<template>
  <v-card
    class="h-100 d-flex flex-column rocket-card"
    hover
    @click="$emit('select', rocket.id)"
  >
    <div class="position-relative bg-grey-lighten-3" style="height: 220px">
      <v-img
        v-if="rocket.image_url && !imageError"
        :alt="rocket.full_name"
        :src="rocket.image_url"
        cover
        height="220"
        @error="imageError = true"
      />
      <div
        v-else
        class="d-flex flex-column align-center justify-center h-100 text-grey-darken-1"
      >
        <v-icon icon="mdi-rocket-launch" size="48" />
        <span class="text-caption mt-2">No Image Available</span>
      </div>

      <v-chip
        v-if="rocket.isCustom"
        class="position-absolute top-0 right-0 ma-2"
        color="primary"
        size="small"
        variant="elevated"
      >
        New
      </v-chip>
    </div>

    <v-card-title class="text-h6 font-weight-bold pt-4">
      {{ rocket.full_name || "Unnamed Rocket" }}
    </v-card-title>

    <v-card-text class="flex-grow-1 text-body-2 text-medium-emphasis">
      <p class="description-clamp">
        {{ rocket.description || "No description available for this rocket." }}
      </p>
    </v-card-text>

    <v-card-actions class="px-4 pb-4">
      <v-btn color="primary" density="comfortable" variant="text">
        View Details
        <v-icon end icon="mdi-arrow-right" />
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
import { ref } from "vue";
import type { Rocket } from "@/types/rocket";

defineProps<{
  rocket: Rocket;
}>();

defineEmits<{
  select: [id: number];
}>();

const imageError = ref(false);
</script>

<style scoped>
.description-clamp {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
