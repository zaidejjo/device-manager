<script setup lang="ts">
/*
 * ─── CreateDeviceForm ──────────────────────────────────────────────
 * Device creation form with validation, loading states, and feedback.
 *
 * Design: Clean form layout with icon-enhanced labels, focus rings,
 * validation highlights, and a submit button with loading spinner.
 * Uses DaisyUI's form-control / input / select classes as base but
 * overrides colours with our premium indigo palette.
 *
 * Validation:
 * • Required fields show a subtle red border + message on error
 * • Name must be at least 2 characters
 * • A location selection is encouraged but not enforced
 */

import { useToast } from 'vue-toastification'
import { useRouter } from 'vue-router'

const router = useRouter()
const toast = useToast()

const props = withDefaults(
  defineProps<{
    locations?: { id: number; name: string }[]
  }>(),
  { locations: () => [] },
)

// ── Form state ─────────────────────────────────────────────────────
const form = reactive({
  name: '',
})

const selectedLocationId = ref<number | undefined>(undefined)
const isLoading = ref(false)

// ── Validation state ───────────────────────────────────────────────
const errors = reactive({
  name: '',
})

function validate(): boolean {
  let valid = true

  if (!form.name.trim()) {
    errors.name = 'Device name is required'
    valid = false
  } else if (form.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
    valid = false
  } else {
    errors.name = ''
  }

  return valid
}

function clearError(field: 'name') {
  errors[field] = ''
}

// ── Submit handler ─────────────────────────────────────────────────
async function handleSubmit() {
  if (!validate()) return

  isLoading.value = true

  try {
    await $fetch('http://localhost:8000/api/devices/', {
      method: 'POST',
      body: {
        name: form.name.trim(),
        location_id: selectedLocationId.value || undefined,
      },
    })
    toast.success('Device created successfully')
    router.push('/devices/')
  } catch (err: any) {
    // Handle API validation errors gracefully
    const message =
      err?.data?.name?.[0] ||
      err?.data?.location_id?.[0] ||
      err?.message ||
      'Failed to create device'
    toast.error(message)
    console.error(err)
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <!-- ── Device Name ─────────────────────────────────────────────── -->
    <div class="form-control w-full">
      <label class="label pb-1.5" for="device-name">
        <span class="label-text flex items-center gap-2 text-sm font-semibold text-slate-700">
          <svg class="h-4 w-4 text-indigo-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          Device Name
          <span class="text-rose-500">*</span>
        </span>
      </label>
      <input
        id="device-name"
        v-model="form.name"
        type="text"
        placeholder="e.g. Main Server, Office Printer"
        class="input w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition-all duration-200"
        :class="
          errors.name
            ? 'border-rose-300 ring-2 ring-rose-100 focus:border-rose-400 focus:ring-rose-200'
            : 'border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100'
        "
        @input="clearError('name')"
      />
      <!-- Error message -->
      <p v-if="errors.name" class="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
        <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4m0 4h.01" />
        </svg>
        {{ errors.name }}
      </p>
      <p v-else class="mt-1 text-xs text-slate-400">Enter a descriptive name for the device.</p>
    </div>

    <!-- ── Location ────────────────────────────────────────────────── -->
    <div class="form-control w-full">
      <label class="label pb-1.5" for="device-location">
        <span class="label-text flex items-center gap-2 text-sm font-semibold text-slate-700">
          <svg class="h-4 w-4 text-indigo-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Location
          <span class="text-xs font-normal text-slate-400">(optional)</span>
        </span>
      </label>
      <select
        id="device-location"
        v-model="selectedLocationId"
        class="select w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm transition-all duration-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
      >
        <option :value="undefined" class="text-slate-400">
          — Select a location —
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
      <p class="mt-1 text-xs text-slate-400">
        Choose where this device is located. You can change this later.
      </p>
    </div>

    <!-- ── Divider ─────────────────────────────────────────────────── -->
    <div class="border-t border-slate-100" />

    <!-- ── Actions ─────────────────────────────────────────────────── -->
    <div class="flex items-center justify-end gap-3">
      <button
        type="button"
        class="btn btn-ghost btn-sm rounded-lg px-5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
        :disabled="isLoading"
        @click="$router.back()"
      >
        Cancel
      </button>
      <button
        type="submit"
        class="btn btn-sm rounded-lg border-none bg-indigo-600 px-6 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition-all duration-200 hover:bg-indigo-700 hover:shadow-lg disabled:cursor-not-allowed disabled:bg-indigo-300 disabled:shadow-none active:scale-[0.97]"
        :disabled="isLoading"
      >
        <!-- Loading spinner -->
        <span v-if="isLoading" class="loading loading-spinner loading-xs" />
        <svg v-else class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 13l4 4L19 7" />
        </svg>
        {{ isLoading ? 'Saving...' : 'Save Device' }}
      </button>
    </div>
  </form>
</template>
