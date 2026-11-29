import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { fetchRocketById, fetchRockets } from '@/services/rocketApi'
import type { NewRocketPayload, Rocket } from '@/types/rocket'

export const useRocketStore = defineStore('rocket', () => {
  const rockets = ref<Rocket[]>([])
  const searchQuery = ref('')
  const isLoading = ref(false)
  const errorMessage = ref<string | null>(null)
  const hasFetched = ref(false)

  const selectedRocket = ref<Rocket | null>(null)
  const isDetailLoading = ref(false)
  const detailErrorMessage = ref<string | null>(null)

  const filteredRockets = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()
    if (!query) return rockets.value

    return rockets.value.filter((rocket) => {
      const nameMatch = rocket.full_name?.toLowerCase().includes(query)
      const descMatch = rocket.description?.toLowerCase().includes(query)
      return nameMatch || descMatch
    })
  })

  async function loadRockets(force = false) {
    if (hasFetched.value && !force) return

    isLoading.value = true
    errorMessage.value = null

    try {
      const apiRockets = await fetchRockets()
      const customRockets = rockets.value.filter((r) => r.isCustom)
      rockets.value = [...customRockets, ...apiRockets]
      hasFetched.value = true
    } catch (err) {
      errorMessage.value = err instanceof Error ? err.message : 'An unexpected error occurred.'
    } finally {
      isLoading.value = false
    }
  }

  async function loadRocketDetail(id: number | string) {
    const numericId = Number(id)
    const existingRocket = rockets.value.find((r) => r.id === numericId)

    // Jika roket baru ditambahkan user (in-memory), langsung gunakan data dari store tanpa hit API
    if (existingRocket?.isCustom) {
      selectedRocket.value = existingRocket
      detailErrorMessage.value = null
      isDetailLoading.value = false
      return
    }

    isDetailLoading.value = true
    detailErrorMessage.value = null
    selectedRocket.value = null

    try {
      selectedRocket.value = await fetchRocketById(id)
    } catch (err) {
      // Fallback jika API detail gagal namun data sudah ada di daftar state
      if (existingRocket) {
        selectedRocket.value = existingRocket
      } else {
        detailErrorMessage.value = err instanceof Error ? err.message : 'Failed to load rocket details.'
      }
    } finally {
      isDetailLoading.value = false
    }
  }

  function addRocket(payload: NewRocketPayload) {
    const newRocket: Rocket = {
      id: Date.now(),
      full_name: payload.full_name.trim(),
      description: payload.description.trim() || null,
      image_url: payload.image_url.trim() || null,
      launch_cost: payload.launch_cost,
      maiden_flight: payload.maiden_flight.trim() || null,
      manufacturer: {
        name: 'SpaceX',
        country_code: payload.country_code.trim() || null,
      },
      isCustom: true,
    }

    rockets.value.unshift(newRocket)
  }

  return {
    rockets,
    searchQuery,
    isLoading,
    errorMessage,
    filteredRockets,
    selectedRocket,
    isDetailLoading,
    detailErrorMessage,
    loadRockets,
    loadRocketDetail,
    addRocket,
  }
})