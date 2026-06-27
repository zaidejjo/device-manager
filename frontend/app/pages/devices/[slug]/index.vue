<script setup lang="ts">
/*
 * ─── Device Details Page ───────────────────────────────────────────
 * Full device information with metadata grid, description, and actions.
 *
 * Design:
 * • Hero header with gradient background showing device name + status
 * • Breadcrumb nav for easy backtracking
 * • Info cards in a responsive 2×2 grid for metadata
 * • Description section with proper typography
 * • Action buttons with clear visual hierarchy
 * • Elegant delete confirmation modal (not browser default)
 * • All states: loading skeleton → error → data
 *
 * The gradient hero uses the indigo palette for brand consistency.
 * Info cards have individual accent colors for scannability.
 */

import { useToast } from 'vue-toastification'

const toast = useToast()
const route = useRoute()
const deviceSlug = route.params.slug as string

// ── SEO ────────────────────────────────────────────────────────────
useSeoMeta({
  title: `Device: ${deviceSlug}`,
})

// ── Data fetching ───────────────────────────────────────────────────
const {
  data: device,
  pending: devicePending,
  error: deviceError,
  refresh: refreshDevice,
} = await useFetch<Record<string, any>>(
  `http://localhost:8000/api/devices/${deviceSlug}/`,
  { lazy: true },
)

const {
  data: locations,
  pending: locationPending,
  error: locationError,
} = await useFetch<Record<string, any>[]>(
  'http://localhost:8000/api/locations/',
  { lazy: true },
)

const loading = computed(() => devicePending.value || locationPending.value)
const fetchError = computed(() => deviceError.value || locationError.value)

// ── Delete modal ───────────────────────────────────────────────────
interface ConfirmModalExposed {
  open: () => void
  close: () => void
}
const deleteModalRef = ref<ConfirmModalExposed>()
const isDeleting = ref(false)

function openDeleteModal() {
  deleteModalRef.value?.open()
}

async function confirmDelete() {
  isDeleting.value = true
  try {
    await $fetch(`http://localhost:8000/api/devices/${deviceSlug}/`, {
      method: 'DELETE',
    })
    toast.success('Device deleted successfully')
    navigateTo('/devices')
  } catch (err) {
    toast.error('Failed to delete device. Please try again.')
    console.error(err)
  } finally {
    isDeleting.value = false
  }
}

// ── Info card data ─────────────────────────────────────────────────
const infoCards = computed(() => [
  {
    label: 'Device Type',
    value: device.value?.type || 'Not specified',
    iconColor: 'indigo' as const,
    icon: '',
  },
  {
    label: 'Model',
    value: device.value?.model || 'Not specified',
    iconColor: 'emerald' as const,
    icon: '',
  },
  {
    label: 'Serial Number',
    value: device.value?.serial_number || 'N/A',
    iconColor: 'violet' as const,
    icon: '',
    mono: true,
  },
  {
    label: 'Date Added',
    value: device.value?.created_at
      ? new Date(device.value.created_at).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : 'Unknown',
    iconColor: 'amber' as const,
    icon: '',
  },
])
</script>

<template>
  <div class="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
    <!-- ════════════════════════════════════════════════════════════════
         LOADING STATE
         ════════════════════════════════════════════════════════════════ -->
    <UiSkeletonLoader v-if="loading" type="detail" />

    <!-- ════════════════════════════════════════════════════════════════
         ERROR STATE
         ════════════════════════════════════════════════════════════════ -->
    <UiErrorState
      v-else-if="fetchError"
      title="Could not load device"
      message="We weren't able to fetch the device details. Please try again."
      :error="String(fetchError)"
      @retry="refreshDevice()"
      @back="navigateTo('/devices')"
    />

    <!-- ════════════════════════════════════════════════════════════════
         DEVICE DETAILS
         ════════════════════════════════════════════════════════════════ -->
    <template v-else-if="device">
      <!-- ── Breadcrumbs ────────────────────────────────────────────── -->
      <UiBreadcrumbs
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Devices', to: '/devices' },
          { label: device.name || device.slug },
        ]"
        class="mb-6"
      />

      <div class="animate-fade-in">
        <!-- ════════════════════════════════════════════════════════════
             HERO HEADER
             ════════════════════════════════════════════════════════════ -->
        <div class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 shadow-soft-xl">
          <!-- Decorative orbs -->
          <div class="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-indigo-500/10 blur-3xl" aria-hidden="true" />
          <div class="pointer-events-none absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" aria-hidden="true" />

          <div class="relative px-8 py-10 sm:px-10 sm:py-12">
            <div class="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <!-- Left: name + meta -->
              <div class="min-w-0 flex-1">
                <h1 class="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                  {{ device.name || device.slug }}
                </h1>
                <div class="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-400">
                  <!-- Location -->
                  <span class="inline-flex items-center gap-1.5">
                    <svg class="h-4 w-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {{ device.location?.name || 'No location assigned' }}
                  </span>

                  <!-- Slug -->
                  <span class="inline-flex items-center gap-1.5 font-mono text-xs">
                    <svg class="h-4 w-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    {{ device.slug }}
                  </span>
                </div>
              </div>

              <!-- Right: status badge -->
              <UiStatusBadge :status="device.status || 'active'" size="md" />
            </div>
          </div>
        </div>

        <!-- ════════════════════════════════════════════════════════════
             CONTENT BODY
             ════════════════════════════════════════════════════════════ -->
        <div class="mt-8 space-y-8">
          <!-- ── Info Cards Grid ──────────────────────────────────── -->
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <UiInfoCard
              v-for="(card, i) in infoCards"
              :key="card.label"
              :label="card.label"
              :value="card.value"
              :icon-color="card.iconColor"
              :mono="card.mono"
              class="animate-fade-in-up"
              :style="{ animationDelay: `${i * 80}ms` }"
            />
          </div>

          <!-- ── Description Section ──────────────────────────────── -->
          <div class="card-premium animate-fade-in-up p-6" style="animation-delay: 250ms">
            <h2 class="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <svg class="h-4 w-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              Description
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-slate-600">
              {{ device.description || 'No description provided for this device.' }}
            </p>
          </div>

          <!-- ── Actions ──────────────────────────────────────────── -->
          <div class="animate-fade-in-up flex flex-col gap-3 sm:flex-row" style="animation-delay: 350ms">
            <!-- Edit (placeholder / future) -->
            <button
              disabled
              class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-500 shadow-sm transition-all duration-200 cursor-not-allowed opacity-60"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit Device
            </button>

            <!-- Assign Location -->
            <LocationModal
              :device="device"
              :locations="locations || []"
              class="flex-1"
            />

            <!-- Delete -->
            <button
              @click="openDeleteModal"
              class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-6 py-3 text-sm font-semibold text-rose-600 shadow-sm transition-all duration-200 hover:bg-rose-50 hover:border-rose-300 active:scale-[0.97]"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete Device
            </button>
          </div>
        </div>
      </div>
    </template>

    <!-- ════════════════════════════════════════════════════════════════
         DELETE CONFIRMATION MODAL
         ════════════════════════════════════════════════════════════════ -->
    <UiConfirmModal
      ref="deleteModalRef"
      title="Delete Device"
      :message="`Are you sure you want to delete \u201C${device?.name || deviceSlug}\u201D? This action cannot be undone.`"
      confirm-label="Delete"
      :danger="true"
      :loading="isDeleting"
      @confirm="confirmDelete"
    />
  </div>
</template>
