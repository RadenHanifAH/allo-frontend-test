<template>
  <v-dialog
    v-model="dialog"
    max-width="560"
  >
    <template #activator="{ props }">
      <v-btn
        color="primary"
        prepend-icon="mdi-plus"
        v-bind="props"
      >
        Add Rocket
      </v-btn>
    </template>

    <v-card>
      <v-card-title class="text-h6 pa-4">
        Add New Rocket
      </v-card-title>
      <v-divider />

      <v-form
        ref="formRef"
        @submit.prevent="handleSubmit"
      >
        <v-card-text class="d-flex flex-column ga-3 pa-4">
          <v-text-field
            v-model="fullName"
            label="Rocket Name *"
            placeholder="e.g., Falcon Heavy Block 5"
            :rules="[(v) => !!v?.trim() || 'Rocket name is required']"
            variant="outlined"
          />

          <v-textarea
            v-model="description"
            label="Description"
            placeholder="Brief description of the rocket..."
            rows="3"
            variant="outlined"
          />

          <v-text-field
            v-model="imageUrl"
            label="Image URL (Optional)"
            placeholder="https://example.com/rocket.jpg"
            variant="outlined"
          />

          <v-row>
            <v-col
              cols="12"
              sm="6"
            >
              <v-text-field
                v-model.number="launchCost"
                label="Cost per Launch (USD)"
                min="0"
                placeholder="e.g., 67000000"
                type="number"
                variant="outlined"
              />
            </v-col>
            <v-col
              cols="12"
              sm="6"
            >
              <v-text-field
                v-model="countryCode"
                label="Country Code"
                placeholder="e.g., USA"
                variant="outlined"
              />
            </v-col>
          </v-row>

          <v-text-field
            v-model="maidenFlight"
            label="First Flight Date"
            type="date"
            variant="outlined"
          />
        </v-card-text>

        <v-divider />
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn
            variant="text"
            @click="closeDialog"
          >
            Cancel
          </v-btn>
          <v-btn
            color="primary"
            type="submit"
            variant="elevated"
          >
            Save Rocket
          </v-btn>
        </v-card-actions>
      </v-form>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { NewRocketPayload } from '@/types/rocket'

const emit = defineEmits<{
  add: [payload: NewRocketPayload]
}>()

const dialog = ref(false)
const formRef = ref<{ validate: () => Promise<{ valid: boolean }> } | null>(null)

const fullName = ref('')
const description = ref('')
const imageUrl = ref('')
const launchCost = ref<number | null>(null)
const countryCode = ref('USA')
const maidenFlight = ref('')

function resetForm() {
  fullName.value = ''
  description.value = ''
  imageUrl.value = ''
  launchCost.value = null
  countryCode.value = 'USA'
  maidenFlight.value = ''
}

function closeDialog() {
  dialog.value = false
  resetForm()
}

async function handleSubmit() {
  const result = await formRef.value?.validate()
  if (!result?.valid) return

  emit('add', {
    full_name: fullName.value,
    description: description.value,
    image_url: imageUrl.value,
    launch_cost: launchCost.value,
    country_code: countryCode.value,
    maiden_flight: maidenFlight.value,
  })
  closeDialog()
}
</script>