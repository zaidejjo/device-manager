<script setup lang="ts">
/*
 * ─── UiPageHeader ───────────────────────────────────────────────────
 * Consistent page header with breadcrumbs, title, description, and
 * optional action buttons.
 *
 * Design: Clean separator between nav context and page content.
 * Title uses a gradient for visual interest on key pages.
 *
 * Usage:
 *   <UiPageHeader
 *     title="Devices"
 *     description="Manage all your devices"
 *     :breadcrumbs="[...]"
 *   >
 *     <template #actions>
 *       <button>Add Device</button>
 *     </template>
 *   </UiPageHeader>
 */

interface BreadcrumbItem {
  label: string
  to?: string
}

const props = withDefaults(
  defineProps<{
    title?: string
    description?: string
    breadcrumbs?: BreadcrumbItem[]
    gradient?: boolean
  }>(),
  {
    title: '',
    description: '',
    breadcrumbs: () => [],
    gradient: false,
  },
)
</script>

<template>
  <div class="mb-8">
    <!-- Breadcrumbs -->
    <UiBreadcrumbs v-if="breadcrumbs.length" :items="breadcrumbs" class="mb-4" />

    <!-- Header row -->
    <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div class="min-w-0 flex-1">
        <!-- Title -->
        <h1
          class="text-2xl font-bold tracking-tight sm:text-3xl"
          :class="gradient ? 'text-gradient' : 'text-slate-900'"
        >
          {{ title }}
        </h1>
        <!-- Description -->
        <p v-if="description" class="mt-1.5 text-sm text-slate-500">
          {{ description }}
        </p>
      </div>

      <!-- Actions slot -->
      <div v-if="$slots.actions" class="flex flex-shrink-0 items-center gap-3">
        <slot name="actions" />
      </div>
    </div>
  </div>
</template>
