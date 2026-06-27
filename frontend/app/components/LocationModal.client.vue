<script setup lang="ts">
/*
 * ─── LocationModal ─────────────────────────────────────────────────
 * A polished modal for assigning or changing a device's location.
 *
 * Design: Uses DaisyUI's <dialog> with our custom backdrop blur,
 * smooth scale-in animation, and proper form layout.
 * The trigger button is styled as a secondary action with an icon.
 *
 * Why .client.ts? This component uses Vue Toastification which is
 * a client-only plugin. The .client suffix prevents SSR issues.
 */

import { useToast } from 'vue-toastification'

const toast = useToast()

const props = withDefaults(
  defineProps<{
    device?: Record<string, any>
    locations?: { id: number; name: string }[]
  }>(),
  { device: () => ({}), locations: () => [] },
)

const selectedLocationId = ref<number | undefined>(undefined)
const isSubmitting = ref(false)

// ── Modal refs ─────────────────────────────────────────────────────
const modalRef = ref<HTMLDialogElement>()

function openModal() {
  // Pre-select current location if it exists
  if (props.device?.location?.id) {
    selectedLocationId.value = props.device.location.id
  } else {
    selectedLocationId.value = undefined
  }
  modalRef.value?.showModal()
}

function closeModal() {
  modalRef.value?.close()
}

function onBackdropClick(e: MouseEvent) {
  if (e.target === modalRef.value) closeModal()
}

// ── Submit handler ─────────────────────────────────────────────────
async function handleSubmit() {
  if (!selectedLocationId.value) {
    toast.warning('Please select a location')
    return
  }

  isSubmitting.value = true

  try {
    await $fetch(
      `http://localhost:8000/api/devices/${props.device.slug}/set-location`,
      {
        method: 'POST',
        body: { location_id: selectedLocationId.value },
      },
    )
    closeModal()
    toast.success(`${props.device.name || 'Device'} location updated`)
    refreshNuxtData()
  } catch (err) {
    console.error(err)
    toast.error('Failed to update location. Please try again.')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div>
    <!-- ── Trigger Button ────────────────────────────────────────── -->
    <button
      type="button"
      @click="openModal"
      class="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.97]"
    >
      <svg class="h-4 w-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
      Change Location
    </button>

    <!-- ── Modal ─────────────────────────────────────────────────── -->
    <dialog
      ref="modalRef"
      class="modal"
      @click="onBackdropClick"
    >
      <!-- Modal backdrop is styled via theme.css (.modal-backdrop) -->
      <div class="modal-box max-w-md animate-scale-in">
        <!-- Header -->
        <div class="flex items-start gap-4">
          <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-indigo-100">
            <svg class="h-6 w-6 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-slate-900">
              Change Location
            </h3>
            <p class="mt-1 text-sm leading-relaxed text-slate-500">
              Update the location for <strong class="text-slate-700">{{ device?.name || 'this device' }}</strong>.
            </p>
          </div>
          <!-- Close button -->
          <button
            type="button"
            class="btn btn-ghost btn-square btn-sm text-slate-400 hover:bg-slate-100"
            aria-label="Close modal"
            @click="closeModal"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="mt-6">
          <div class="form-control">
            <label class="label pb-1.5" for="modal-location-select">
              <span class="label-text text-sm font-semibold text-slate-700">Select Location</span>
            </label>
            <select
              id="modal-location-select"
              v-model="selectedLocationId"
              class="select w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm transition-all duration-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
            >
              <option :value="undefined" disabled class="text-slate-400">
                — Choose a location —
              </option>
              <option
                v-for="loc in locations"
                :key="loc.id"
                :value="loc.id"
                class="text-slate-900"
              >
                {{ loc.name }}
              </option>
            </select>
          </div>

          <!-- Actions -->
          <div class="modal-action mt-8">
            <button
              type="button"
              class="btn btn-ghost btn-sm rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-100"
              :disabled="isSubmitting"
              @click="closeModal"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="btn btn-sm rounded-lg border-none bg-indigo-600 px-5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-300 disabled:shadow-none active:scale-[0.97]"
              :disabled="isSubmitting"
            >
              <span v-if="isSubmitting" class="loading loading-spinner loading-xs" />
              <svg v-else class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 13l4 4L19 7" />
              </svg>
              {{ isSubmitting ? 'Updating...' : 'Update Location' }}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  </div>
</template>
