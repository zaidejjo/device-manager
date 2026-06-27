<script setup lang="ts">
/*
 * ─── UiBreadcrumbs ─────────────────────────────────────────────────
 * Breadcrumb navigation with chevron separators and hover effects.
 *
 * Design: Clean, minimal — like Linear's breadcrumbs.
 * Each segment has a subtle hover underline effect.
 *
 * Usage:
 *   <UiBreadcrumbs :items="[
 *     { label: 'Devices', to: '/devices' },
 *     { label: 'My Device', to: '' },
 *   ]" />
 */

interface BreadcrumbItem {
  label: string
  to?: string
}

const props = defineProps<{
  items: BreadcrumbItem[]
}>()
</script>

<template>
  <nav aria-label="Breadcrumb" class="flex items-center">
    <ol class="flex items-center gap-1.5 text-sm">
      <li v-for="(item, index) in items" :key="index" class="flex items-center gap-1.5">
        <!-- Chevron separator (skip for first item) -->
        <svg
          v-if="index > 0"
          class="h-3.5 w-3.5 text-slate-400 flex-shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>

        <!-- Link or plain text -->
        <NuxtLink
          v-if="item.to"
          :to="item.to"
          class="group relative font-medium text-slate-500 transition-colors duration-200 hover:text-indigo-600"
        >
          {{ item.label }}
          <span
            class="absolute -bottom-px left-0 h-px w-0 bg-indigo-400 transition-all duration-300 group-hover:w-full"
            aria-hidden="true"
          />
        </NuxtLink>
        <span
          v-else
          class="font-semibold text-slate-900"
          aria-current="page"
        >
          {{ item.label }}
        </span>
      </li>
    </ol>
  </nav>
</template>
