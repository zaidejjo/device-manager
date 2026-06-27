<script setup lang="ts">
/*
 * ─── UiInfoCard ─────────────────────────────────────────────────────
 * A metadata display card with icon, label, and value.
 *
 * Used in grid layouts on detail pages to show structured data like
 * device type, model, serial number, date, etc.
 *
 * Design: Clean card with icon container, subtle background.
 * The icon area uses a soft accent color that's unique per card
 * (customizable via iconColor prop).
 *
 * Usage:
 *   <UiInfoCard
 *     label="Device Type"
 *     :value="device.type"
 *     icon="monitor"
 *     icon-color="indigo"
 *   />
 */

const props = withDefaults(
  defineProps<{
    label: string
    value: string
    icon?: string // SVG path for the icon
    iconColor?: 'indigo' | 'emerald' | 'violet' | 'amber' | 'rose' | 'sky'
    mono?: boolean
  }>(),
  {
    icon: '',
    iconColor: 'indigo',
    mono: false,
  },
)

// ── Icon color → Tailwind class map ────────────────────────────────
const iconBgMap: Record<string, string> = {
  indigo: 'bg-indigo-100 text-indigo-600',
  emerald: 'bg-emerald-100 text-emerald-600',
  violet: 'bg-violet-100 text-violet-600',
  amber: 'bg-amber-100 text-amber-600',
  rose: 'bg-rose-100 text-rose-600',
  sky: 'bg-sky-100 text-sky-600',
}

// ── Default icons by label pattern (fallback) ──────────────────────
const defaultIcons: Record<string, string> = {
  type: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z',
  model: 'M13 10V3L4 14h7v7l9-11h-7z',
  serial: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
  date: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
  location: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z',
  version: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
}

const resolvedIcon = computed(() => {
  if (props.icon) return props.icon
  const key = props.label.toLowerCase().replace(/\s+/g, '')
  for (const [k, v] of Object.entries(defaultIcons)) {
    if (key.includes(k)) return v
  }
  return defaultIcons.type
})

const resolvedIconBg = computed(() => iconBgMap[props.iconColor] || iconBgMap.indigo)
</script>

<template>
  <div
    class="group card-premium flex items-start gap-4 p-5 transition-all duration-250 hover:translate-y-[-1px]"
  >
    <!-- Icon -->
    <div
      class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl transition-all duration-200 group-hover:scale-110"
      :class="resolvedIconBg"
    >
      <svg
        class="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path :d="resolvedIcon" />
      </svg>
    </div>

    <!-- Text -->
    <div class="min-w-0 flex-1">
      <p class="text-xs font-medium uppercase tracking-wider text-slate-500">
        {{ label }}
      </p>
      <p
        class="mt-0.5 text-sm font-semibold text-slate-900"
        :class="{ 'font-mono tracking-tight': mono }"
      >
        {{ value || '—' }}
      </p>
    </div>
  </div>
</template>
