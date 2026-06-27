<script setup lang="ts">
/*
 * ─── Home Page — Dashboard ─────────────────────────────────────────
 * A premium landing / overview page.
 *
 * Design: Clean hero with gradient accent, quick stats, and CTA cards.
 * The gradient uses the indigo palette for a memorable first impression.
 * Stats cards have subtle hover lift effects.
 *
 * Layout: Hero section → stats grid → CTA cards → footer note
 */

useSeoMeta({ title: 'Home' })

// ── Quick stats (mock — replace with real data later) ──────────────
const stats = [
  { label: 'Total Devices', value: '—', icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z', color: 'indigo' as const },
  { label: 'Locations', value: '—', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z', color: 'emerald' as const },
  { label: 'Active Devices', value: '—', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', color: 'violet' as const },
]

// ── Quick action cards ─────────────────────────────────────────────
const actions = [
  {
    title: 'Browse Devices',
    description: 'View and manage all registered devices in your inventory.',
    to: '/devices',
    icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z',
    gradient: 'from-indigo-500 to-violet-600',
  },
  {
    title: 'Add New Device',
    description: 'Register a new device and assign it to a location.',
    to: '/devices/create',
    icon: 'M12 6v6m0 0v6m0-6h6m-6 0H6',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    title: 'Manage Locations',
    description: 'Organize your workspace by managing device locations.',
    to: '/locations',
    icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z',
    gradient: 'from-amber-500 to-orange-600',
  },
]
</script>

<template>
  <div class="min-h-full">
    <!-- ════════════════════════════════════════════════════════════════
         HERO SECTION
         ════════════════════════════════════════════════════════════════ -->
    <div class="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <!-- Decorative gradient orbs -->
      <div class="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" aria-hidden="true" />
      <div class="pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" aria-hidden="true" />

      <div class="relative mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:py-28">
        <div class="max-w-2xl animate-fade-in-up">
          <!-- Badge -->
          <div class="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-sm">
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50" />
            Device Management Dashboard
          </div>

          <h1 class="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Manage your
            <span class="text-gradient">devices</span>
            with ease
          </h1>
          <p class="mt-4 max-w-lg text-lg leading-relaxed text-slate-400">
            A streamlined interface for tracking, organizing, and monitoring all your devices across multiple locations.
          </p>

          <!-- CTA buttons -->
          <div class="mt-8 flex flex-wrap items-center gap-4">
            <NuxtLink
              to="/devices"
              class="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:bg-indigo-500 hover:shadow-xl hover:shadow-indigo-500/30 active:scale-[0.97]"
            >
              View Devices
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </NuxtLink>
            <NuxtLink
              to="/devices/create"
              class="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-300 backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:text-white active:scale-[0.97]"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                <path d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add Device
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <!-- ════════════════════════════════════════════════════════════════
         CONTENT AREA
         ════════════════════════════════════════════════════════════════ -->
    <div class="mx-auto max-w-7xl px-6 pb-16 sm:px-8">
      <!-- ── Stats Grid ─────────────────────────────────────────────── -->
      <div class="mt-[-2.5rem] grid gap-4 sm:grid-cols-3">
        <div
          v-for="(stat, i) in stats"
          :key="stat.label"
          class="card-premium animate-fade-in-up bg-white p-5 shadow-soft-lg"
          :style="{ animationDelay: `${i * 100}ms` }"
        >
          <div class="flex items-center gap-4">
            <div
              class="flex h-10 w-10 items-center justify-center rounded-xl"
              :class="{
                'bg-indigo-100 text-indigo-600': stat.color === 'indigo',
                'bg-emerald-100 text-emerald-600': stat.color === 'emerald',
                'bg-violet-100 text-violet-600': stat.color === 'violet',
              }"
            >
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path :d="stat.icon" />
              </svg>
            </div>
            <div>
              <p class="text-2xl font-bold text-slate-900">{{ stat.value }}</p>
              <p class="text-xs font-medium text-slate-500">{{ stat.label }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- ── Quick Action Cards ─────────────────────────────────────── -->
      <h2 class="mt-12 mb-6 text-lg font-semibold text-slate-900">
        Quick Actions
      </h2>

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <NuxtLink
          v-for="(action, i) in actions"
          :key="action.title"
          :to="action.to"
          class="group card-premium animate-fade-in-up relative overflow-hidden p-6 transition-all duration-300 hover:translate-y-[-2px]"
          :style="{ animationDelay: `${(i + 3) * 100}ms` }"
        >
          <!-- Gradient accent line at top -->
          <div
            class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            :class="action.gradient"
          />

          <div
            class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br shadow-lg transition-transform duration-300 group-hover:scale-110"
            :class="action.gradient"
          >
            <svg class="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <path :d="action.icon" />
            </svg>
          </div>

          <h3 class="text-base font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
            {{ action.title }}
          </h3>
          <p class="mt-1 text-sm text-slate-500">
            {{ action.description }}
          </p>

          <!-- Arrow icon on hover -->
          <div class="mt-4 flex items-center gap-1 text-xs font-semibold text-indigo-600 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1">
            <span>Explore</span>
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </div>
        </NuxtLink>
      </div>

      <!-- ── Footer note ────────────────────────────────────────────── -->
      <p class="mt-12 text-center text-xs text-slate-400">
        Use the sidebar to navigate between sections.
      </p>
    </div>
  </div>
</template>
