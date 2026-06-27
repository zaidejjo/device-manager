<script setup lang="ts">
/*
 * ─── UiStatusBadge ──────────────────────────────────────────────────
 * Soft, rounded status badge with color-coded variants.
 *
 * Variants map to semantic states:
 *   active   → green  (device is online / operational)
 *   inactive → slate  (device is offline / disabled)
 *   warning  → amber  (device has warnings)
 *   error    → rose   (device has errors)
 *   info     → blue   (device has info / in-progress)
 *   default  → slate  (unknown status)
 *
 * Design: Soft pastel backgrounds — not loud, but clearly scannable.
 */

const props = withDefaults(
  defineProps<{
    status?: string
    label?: string
    size?: 'sm' | 'md'
  }>(),
  {
    status: 'default',
    label: '',
    size: 'sm',
  },
)

// ── Derive visual style from status string ─────────────────────────
const variant = computed(() => {
  const s = props.status.toLowerCase()
  if (['active', 'online', 'connected', 'operational', 'on', 'enabled'].includes(s)) return 'active'
  if (['inactive', 'offline', 'disconnected', 'off', 'disabled'].includes(s)) return 'inactive'
  if (['warning', 'degraded', 'pending'].includes(s)) return 'warning'
  if (['error', 'failed', 'critical', 'down'].includes(s)) return 'error'
  if (['info', 'in_progress', 'processing', 'updating'].includes(s)) return 'info'
  return 'default'
})

const displayLabel = computed(() => {
  if (props.label) return props.label
  // Humanize the status string
  return props.status
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
})

// Tailwind maps per variant
const variantStyles: Record<string, string> = {
  active: 'bg-emerald-50 text-emerald-700 ring-emerald-600/10',
  inactive: 'bg-slate-100 text-slate-600 ring-slate-500/10',
  warning: 'bg-amber-50 text-amber-700 ring-amber-600/10',
  error: 'bg-rose-50 text-rose-700 ring-rose-600/10',
  info: 'bg-blue-50 text-blue-700 ring-blue-600/10',
  default: 'bg-slate-50 text-slate-500 ring-slate-400/10',
}

const dotStyles: Record<string, string> = {
  active: 'bg-emerald-500',
  inactive: 'bg-slate-400',
  warning: 'bg-amber-500',
  error: 'bg-rose-500',
  info: 'bg-blue-500',
  default: 'bg-slate-300',
}
</script>

<template>
  <span
    class="inline-flex items-center gap-1.5 rounded-full font-medium ring-1 ring-inset transition-all duration-200"
    :class="[
      variantStyles[variant] || variantStyles.default,
      size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm',
    ]"
  >
    <!-- Status dot -->
    <span
      class="h-1.5 w-1.5 rounded-full"
      :class="dotStyles[variant] || dotStyles.default"
      aria-hidden="true"
    />
    {{ displayLabel }}
  </span>
</template>
