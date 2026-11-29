<template>
  <v-container class="py-8" max-width="1200">
    <div class="d-flex flex-column flex-sm-row align-sm-center justify-space-between ga-4 mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold">SpaceX Rockets</h1>
        <p class="text-body-2 text-medium-emphasis">
          Explore SpaceX launch vehicles and specifications
        </p>
      </div>
      <AddRocketDialog @add="rocketStore.addRocket" />
    </div>

    <div class="mb-6">
      <RocketFilter v-model="rocketStore.searchQuery" />
    </div>

    <StatusState
      v-if="rocketStore.isLoading || rocketStore.errorMessage || rocketStore.filteredRockets.length === 0"
      :empty="!rocketStore.isLoading && !rocketStore.errorMessage && rocketStore.filteredRockets.length === 0"
      :error="rocketStore.errorMessage"
      :loading="rocketStore.isLoading"
      empty-text="No rockets match your filter criteria."
      loading-text="Fetching SpaceX rockets..."
      @retry="rocketStore.loadRockets(true)"
    />

    <v-row v-else>
      <v-col
        v-for="rocket in rocketStore.filteredRockets"
        :key="rocket.id"
        cols="12"
        lg="4"
        sm="6"
      >
        <RocketCard :rocket="rocket" @select="goToDetail" />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useRocketStore } from '@/stores/rocketStore'

const router = useRouter()
const rocketStore = useRocketStore()

onMounted(() => {
  rocketStore.loadRockets()
})

function goToDetail(id: number) {
  router.push(`/rockets/${id}`)
}
</script>