<script setup lang="ts">
/*
 * ─── Devices List Page ─────────────────────────────────────────────
 * Shows all devices in a responsive card grid with search, filtering,
 * and status indicators.
 *
 * Design: Premium card-based layout (not a basic table). Each card
 * has hover lift, border accent, and quick action. The search bar
 * and page header provide clear navigation context.
 *
 * States: loading → skeleton, error → error state, empty → empty state,
 * data → card grid
 */

useSeoMeta({ title: 'Devices' })

// ── Types ──────────────────────────────────────────────────────────
interface Device {
  id: string
  slug: string
  name: string
  status: string
  location?: { id: number; name: string } | null
  type?: string
  created_at?: string
}

// ── Data fetching ───────────────────────────────────────────────────
const {
  data: devices,
  pending,
  error,
  refresh,
} = await useFetch<Device[]>('http://localhost:8000/api/devices/', {
  // Prevent blocking navigation — show skeleton instead
  lazy: true,
})

// ── Search / Filter state ──────────────────────────────────────────
const searchQuery = ref('')

const filteredDevices = computed(() => {
  if (!devices.value) return []
  if (!searchQuery.value.trim()) return devices.value
  const q = searchQuery.value.toLowerCase()
  return devices.value.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.slug?.toLowerCase().includes(q) ||
      d.type?.toLowerCase().includes(q) ||
      d.location?.name?.toLowerCase().includes(q),
  )
})

// ── Status filter ──────────────────────────────────────────────────
const activeFilter = ref<'all' | 'active' | 'inactive'>('all')

const statusFilteredDevices = computed(() => {
  if (activeFilter.value === 'all') return filteredDevices.value
  return filteredDevices.value.filter((d) => {
    const s = d.status?.toLowerCase() || ''
    if (activeFilter.value === 'active') {
      return ['active', 'online', 'connected', 'operational'].includes(s)
    }
    return ['inactive', 'offline', 'disconnected', 'off', 'disabled'].includes(s)
  })
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <!-- ════════════════════════════════════════════════════════════════
         PAGE HEADER
         ════════════════════════════════════════════════════════════════ -->
    <UiPageHeader
      title="Devices"
      description="View and manage all registered devices"
      :breadcrumbs="[{ label: 'Home', to: '/' }, { label: 'Devices' }]"
      gradient
    >
      <template #actions>
        <NuxtLink
          to="/devices/create"
          class="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition-all duration-200 hover:bg-indigo-700 hover:shadow-lg active:scale-[0.97]"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <path d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          New Device
        </NuxtLink>
      </template>
    </UiPageHeader>

    <!-- ════════════════════════════════════════════════════════════════
         SEARCH & FILTERS BAR
         ════════════════════════════════════════════════════════════════ -->
    <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div class="w-full max-w-md">
        <UiSearchBar v-model="searchQuery" placeholder="Search devices by name, type, or location..." />
      </div>

      <div class="flex items-center gap-2">
        <!-- Status filter pills -->
        <button
          v-for="filter in ([{ label: 'All', value: 'all' }, { label: 'Active', value: 'active' }, { label: 'Inactive', value: 'inactive' }] as const)"
          :key="filter.value"
          class="rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-200"
          :class="
            activeFilter === filter.value
              ? 'bg-indigo-100 text-indigo-700 shadow-sm'
              : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'
          "
          @click="activeFilter = filter.value"
        >
          {{ filter.label }}
        </button>
      </div>
    </div>

    <!-- ════════════════════════════════════════════════════════════════
         LOADING STATE
         ════════════════════════════════════════════════════════════════ -->
    <UiSkeletonLoader v-if="pending" type="card" :count="6" />

    <!-- ════════════════════════════════════════════════════════════════
         ERROR STATE
         ════════════════════════════════════════════════════════════════ -->
    <UiErrorState
      v-else-if="error"
      title="Failed to load devices"
      message="We couldn't fetch the device list. Please check your connection and try again."
      :error="String(error)"
      @retry="refresh()"
      @back="navigateTo('/')"
    />

    <!-- ════════════════════════════════════════════════════════════════
         EMPTY STATE (no devices at all)
         ════════════════════════════════════════════════════════════════ -->
    <UiEmptyState
      v-else-if="!devices || devices.length === 0"
      title="No devices yet"
      description="Add your first device to start tracking your inventory."
      action-label="Add Device"
      action-to="/devices/create"
      icon-type="device"
    />

    <!-- ════════════════════════════════════════════════════════════════
         EMPTY STATE (search returned no results)
         ════════════════════════════════════════════════════════════════ -->
    <UiEmptyState
      v-else-if="statusFilteredDevices.length === 0"
      title="No matching devices"
      description="Try adjusting your search or filter to find what you're looking for."
      icon-type="search"
    />

    <!-- ════════════════════════════════════════════════════════════════
         DEVICE CARDS GRID
         ════════════════════════════════════════════════════════════════ -->
    <div v-else class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <NuxtLink
        v-for="(device, index) in statusFilteredDevices"
        :key="device.id"
        :to="`/devices/${device.slug}`"
        class="group card-premium animate-fade-in relative flex flex-col p-5 transition-all duration-250 hover:translate-y-[-2px]"
        :style="{ animationDelay: `${index * 60}ms` }"
      >
        <!-- Top row: icon + status badge -->
        <div class="flex items-start justify-between">
          <!-- Device icon -->
          <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100 shadow-soft transition-transform duration-200 group-hover:scale-110 group-hover:from-indigo-100 group-hover:to-indigo-200">
            <svg class="h-5 w-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
          </div>

          <UiStatusBadge :status="device.status || 'active'" size="sm" />
        </div>

        <!-- Device name -->
        <h3 class="mt-4 text-base font-semibold text-slate-900 transition-colors group-hover:text-indigo-600">
          {{ device.name }}
        </h3>

        <!-- Location -->
        <div
          v-if="device.location?.name"
          class="mt-1.5 flex items-center gap-1.5 text-sm text-slate-500"
        >
          <svg class="h-3.5 w-3.5 flex-shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span class="truncate">{{ device.location.name }}</span>
        </div>
        <p v-else class="mt-1.5 text-sm text-slate-400">No location assigned</p>

        <!-- Bottom: type + arrow hint -->
        <div class="mt-auto flex items-center justify-between pt-4">
          <span v-if="device.type" class="text-xs font-medium text-slate-400">
            {{ device.type }}
          </span>
          <span v-else />

          <!-- Arrow on hover -->
          <svg
            class="h-4 w-4 text-indigo-400 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </div>

        <!-- Bottom border accent on hover -->
        <div class="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 rounded-b-2xl bg-gradient-to-r from-indigo-500 to-violet-500 transition-transform duration-300 group-hover:scale-x-100" />
      </NuxtLink>
    </div>
  </div>
</template>
