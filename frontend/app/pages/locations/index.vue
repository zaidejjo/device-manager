<script setup lang="ts">
/*
 * ─── Locations Page ────────────────────────────────────────────────
 * Manage device locations.
 *
 * Design: Consistent with the devices list — uses the same card
 * grid pattern and UiEmptyState for when no locations exist.
 * Each location card shows name and device count.
 */

useSeoMeta({ title: 'Locations' })

interface Location {
  id: number
  name: string
  slug?: string
  device_count?: number
  created_at?: string
}

const {
  data: locations,
  pending,
  error,
  refresh,
} = await useFetch<Location[]>('http://localhost:8000/api/locations/', {
  lazy: true,
})

// ── Search ─────────────────────────────────────────────────────────
const searchQuery = ref('')

const filteredLocations = computed(() => {
  if (!locations.value) return []
  if (!searchQuery.value.trim()) return locations.value
  const q = searchQuery.value.toLowerCase()
  return locations.value.filter((l) => l.name.toLowerCase().includes(q))
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <!-- ════════════════════════════════════════════════════════════════
         PAGE HEADER
         ════════════════════════════════════════════════════════════════ -->
    <UiPageHeader
      title="Locations"
      description="Manage where your devices are deployed"
      :breadcrumbs="[{ label: 'Home', to: '/' }, { label: 'Locations' }]"
      gradient
    />

    <!-- ════════════════════════════════════════════════════════════════
         SEARCH BAR
         ════════════════════════════════════════════════════════════════ -->
    <div class="mb-6 max-w-md">
      <UiSearchBar v-model="searchQuery" placeholder="Search locations..." />
    </div>

    <!-- ════════════════════════════════════════════════════════════════
         LOADING
         ════════════════════════════════════════════════════════════════ -->
    <UiSkeletonLoader v-if="pending" type="card" :count="4" />

    <!-- ════════════════════════════════════════════════════════════════
         ERROR
         ════════════════════════════════════════════════════════════════ -->
    <UiErrorState
      v-else-if="error"
      title="Failed to load locations"
      message="We couldn't fetch the locations. Please try again."
      :error="String(error)"
      @retry="refresh()"
      @back="navigateTo('/')"
    />

    <!-- ════════════════════════════════════════════════════════════════
         EMPTY
         ════════════════════════════════════════════════════════════════ -->
    <UiEmptyState
      v-else-if="!locations || locations.length === 0"
      title="No locations yet"
      description="Locations help you organize where your devices are deployed."
      action-label="Add Location"
      action-to="#"
      icon-type="location"
    />

    <!-- ════════════════════════════════════════════════════════════════
         SEARCH EMPTY
         ════════════════════════════════════════════════════════════════ -->
    <UiEmptyState
      v-else-if="filteredLocations.length === 0"
      title="No matching locations"
      description="Try a different search term."
      icon-type="search"
    />

    <!-- ════════════════════════════════════════════════════════════════
         LOCATIONS GRID
         ════════════════════════════════════════════════════════════════ -->
    <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="(location, index) in filteredLocations"
        :key="location.id"
        class="card-premium animate-fade-in flex items-start gap-4 p-5 transition-all duration-250 hover:translate-y-[-1px]"
        :style="{ animationDelay: `${index * 60}ms` }"
      >
        <!-- Icon -->
        <div class="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-50 to-emerald-100 shadow-soft">
          <svg class="h-5 w-5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>

        <div class="min-w-0 flex-1">
          <h3 class="text-base font-semibold text-slate-900">
            {{ location.name }}
          </h3>
          <p class="mt-0.5 text-sm text-slate-500">
            {{ location.device_count ?? '—' }} device{{ location.device_count !== 1 ? 's' : '' }}
          </p>
        </div>

        <!-- Chevron -->
        <svg class="mt-2 h-4 w-4 flex-shrink-0 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </div>
    </div>
  </div>
</template>
