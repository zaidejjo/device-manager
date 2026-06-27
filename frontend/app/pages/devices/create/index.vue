<script setup lang="ts">
/*
 * ─── Create Device Page ────────────────────────────────────────────
 * A clean, focused form page for adding a new device.
 *
 * Design: Minimal distraction — centered card with the form.
 * Breadcrumb shows context, header is clear, form uses our
 * design system with proper spacing, focus states, and validation.
 *
 * The actual form logic is in ~/components/CreateDeviceForm.vue
 * to keep this page lean.
 */

useSeoMeta({ title: 'Add Device' })

// ── Fetch available locations ──────────────────────────────────────
const { data: locations, error: locationsError } = await useFetch<
  { id: number; name: string }[]
>('http://localhost:8000/api/locations/', { lazy: true })
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
    <!-- ════════════════════════════════════════════════════════════════
         PAGE HEADER
         ════════════════════════════════════════════════════════════════ -->
    <UiPageHeader
      title="Add New Device"
      description="Register a new device and assign it to a location."
      :breadcrumbs="[
        { label: 'Home', to: '/' },
        { label: 'Devices', to: '/devices' },
        { label: 'Add Device' },
      ]"
    >
      <template #actions>
        <NuxtLink
          to="/devices"
          class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 active:scale-[0.97]"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Devices
        </NuxtLink>
      </template>
    </UiPageHeader>

    <!-- ════════════════════════════════════════════════════════════════
         FORM CARD
         ════════════════════════════════════════════════════════════════ -->
    <div class="animate-fade-in-up">
      <!-- Error fetching locations -->
      <div
        v-if="locationsError"
        class="card-premium mb-6 border-rose-200 bg-rose-50 p-5"
      >
        <div class="flex items-center gap-3">
          <svg class="h-5 w-5 flex-shrink-0 text-rose-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4m0 4h.01" />
          </svg>
          <p class="text-sm font-medium text-rose-700">
            Could not load locations. You can still create a device and assign a location later.
          </p>
        </div>
      </div>

      <div class="card-premium overflow-hidden">
        <div class="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white px-6 py-4">
          <div class="flex items-center gap-3">
            <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 shadow-sm">
              <svg class="h-4 w-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                <path d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <div>
              <h2 class="text-sm font-semibold text-slate-900">Device Information</h2>
              <p class="text-xs text-slate-500">Fill in the details for the new device</p>
            </div>
          </div>
        </div>

        <div class="p-6 sm:p-8">
          <CreateDeviceForm :locations="locations || []" />
        </div>
      </div>
    </div>
  </div>
</template>
