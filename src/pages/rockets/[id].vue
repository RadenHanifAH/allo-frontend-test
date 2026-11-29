<template>
  <v-container class="py-8" max-width="960">
    <v-btn
      class="mb-6"
      prepend-icon="mdi-arrow-left"
      variant="text"
      @click="router.push('/')"
    >
      Back to Rocket List
    </v-btn>

    <StatusState
      v-if="rocketStore.isDetailLoading || rocketStore.detailErrorMessage || !rocket"
      :empty="!rocketStore.isDetailLoading && !rocketStore.detailErrorMessage && !rocket"
      :error="rocketStore.detailErrorMessage"
      :loading="rocketStore.isDetailLoading"
      empty-text="Rocket details not found."
      loading-text="Loading rocket details..."
      @retry="loadDetail"
    />

    <v-card v-else class="overflow-hidden">
      <v-row no-gutters>
        <v-col class="bg-grey-lighten-3" cols="12" md="5">
          <v-img
            v-if="rocket.image_url && !imageError"
            :alt="rocket.full_name"
            :src="rocket.image_url"
            class="h-100"
            cover
            min-height="320"
            @error="imageError = true"
          />
          <div
            v-else
            class="d-flex flex-column align-center justify-center h-100 py-12 text-grey-darken-1"
            style="min-height: 320px;"
          >
            <v-icon icon="mdi-rocket-launch" size="64" />
            <span class="text-body-2 mt-2">No Image Available</span>
          </div>
        </v-col>

        <v-col cols="12" md="7">
          <v-card-text class="pa-6">
            <div class="d-flex align-center ga-2 mb-2">
              <h1 class="text-h4 font-weight-bold">
                {{ rocket.full_name || 'Unnamed Rocket' }}
              </h1>
              <v-chip v-if="rocket.isCustom" color="primary" size="small">
                New
              </v-chip>
            </div>

            <p class="text-body-1 text-medium-emphasis mt-4 mb-6">
              {{ rocket.description || 'No description available for this rocket.' }}
            </p>

            <v-divider class="mb-6" />

            <v-row>
              <v-col cols="12" sm="4">
                <div class="text-caption text-medium-emphasis">Cost per Launch</div>
                <div class="text-subtitle-1 font-weight-bold mt-1">
                  {{ formattedLaunchCost }}
                </div>
              </v-col>

              <v-col cols="12" sm="4">
                <div class="text-caption text-medium-emphasis">Country</div>
                <div class="text-subtitle-1 font-weight-bold mt-1">
                  {{ rocket.manufacturer?.country_code || 'N/A' }}
                </div>
              </v-col>

              <v-col cols="12" sm="4">
                <div class="text-caption text-medium-emphasis">First Flight</div>
                <div class="text-subtitle-1 font-weight-bold mt-1">
                  {{ formattedMaidenFlight }}
                </div>
              </v-col>
            </v-row>
          </v-card-text>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRocketStore } from '@/stores/rocketStore'

const route = useRoute()
const router = useRouter()
const rocketStore = useRocketStore()

const imageError = ref(false)
const rocket = computed(() => rocketStore.selectedRocket)

const formattedLaunchCost = computed(() => {
  const cost = rocket.value?.launch_cost
  if (cost === null || cost === undefined) return 'Unknown'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(cost)
})

const formattedMaidenFlight = computed(() => {
  const dateStr = rocket.value?.maiden_flight
  if (!dateStr) return 'Unknown'
  const parsed = new Date(dateStr)
  if (Number.isNaN(parsed.getTime())) return dateStr
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(parsed)
})

function loadDetail() {
  imageError.value = false
  const id = (route.params as { id: string }).id
  if (id) {
    rocketStore.loadRocketDetail(id)
  }
}

onMounted(loadDetail)
watch(() => (route.params as { id: string }).id, loadDetail)
</script>