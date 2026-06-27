<script setup lang="ts">
/*
 * ─── UiEmptyState ───────────────────────────────────────────────────
 * Beautiful empty state with an illustration-style icon, message,
 * description, and optional action button.
 *
 * Design: Centered, friendly, and encouraging — not a dead end.
 * The icon is large and uses a soft gradient.
 *
 * Usage:
 *   <UiEmptyState
 *     title="No devices found"
 *     description="Add your first device to get started."
 *     action-label="Add Device"
 *     action-to="/devices/create"
 *   />
 */

const props = withDefaults(
  defineProps<{
    title?: string
    description?: string
    actionLabel?: string
    actionTo?: string
    iconType?: 'device' | 'location' | 'search' | 'generic'
  }>(),
  {
    title: 'Nothing here yet',
    description: '',
    actionLabel: '',
    actionTo: '',
    iconType: 'generic',
  },
)

// ── SVG icons for different empty states ───────────────────────────
const icons: Record<string, { path: string; viewBox: string }> = {
  device: {
    viewBox: '0 0 24 24',
    path: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z',
  },
  location: {
    viewBox: '0 0 24 24',
    path: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z',
  },
  search: {
    viewBox: '0 0 24 24',
    path: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
  },
  generic: {
    viewBox: '0 0 24 24',
    path: 'M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4',
  },
}
</script>

<template>
  <div class="flex flex-col items-center justify-center py-16 px-6 animate-fade-in-up">
    <!-- Icon container with gradient background -->
    <div class="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 shadow-soft">
      <svg
        class="h-10 w-10 text-slate-400"
        :viewBox="icons[iconType].viewBox"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path :d="icons[iconType].path" />
      </svg>
    </div>

    <!-- Title -->
    <h3 class="text-lg font-semibold text-slate-900">
      {{ title }}
    </h3>

    <!-- Description -->
    <p v-if="description" class="mt-1.5 max-w-sm text-center text-sm text-slate-500">
      {{ description }}
    </p>

    <!-- Action CTA -->
    <NuxtLink
      v-if="actionLabel && actionTo"
      :to="actionTo"
      class="group mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition-all duration-200 hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200/50 active:scale-[0.97]"
    >
      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
        <path d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
      </svg>
      {{ actionLabel }}
    </NuxtLink>
  </div>
</template>
