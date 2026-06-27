<script setup lang="ts">
/*
 * ─── UiSkeletonLoader ──────────────────────────────────────────────
 * Skeleton loading placeholders that shimmer instead of spinning.
 *
 * Design: Uses a subtle shimmer gradient animation rather than a
 * spinner — feels faster and more premium (inspired by Linear/Skeleton).
 *
 * Usage:
 *   <UiSkeletonLoader type="card" :count="3" />
 *   <UiSkeletonLoader type="list" :rows="5" />
 *   <UiSkeletonLoader type="detail" />
 */

const props = withDefaults(
  defineProps<{
    type?: 'card' | 'list' | 'detail' | 'text'
    count?: number
    rows?: number
  }>(),
  {
    type: 'card',
    count: 1,
    rows: 3,
  },
)
</script>

<template>
  <!-- ── Card Grid Skeleton ────────────────────────────────────────── -->
  <div v-if="type === 'card'" class="grid gap-4" :style="{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }">
    <div v-for="i in count" :key="i" class="card-premium animate-fade-in p-5" :style="{ animationDelay: `${(i - 1) * 80}ms` }">
      <div class="flex items-center gap-4">
        <div class="skeleton-premium h-12 w-12 rounded-xl" />
        <div class="flex-1 space-y-2.5">
          <div class="skeleton-premium h-4 w-3/5" />
          <div class="skeleton-premium h-3 w-2/5" />
        </div>
        <div class="skeleton-premium h-8 w-20 rounded-lg" />
      </div>
    </div>
  </div>

  <!-- ── List / Table Row Skeleton ─────────────────────────────────── -->
  <div v-else-if="type === 'list'" class="space-y-3">
    <div v-for="i in rows" :key="i" class="card-premium animate-fade-in flex items-center gap-4 p-4" :style="{ animationDelay: `${(i - 1) * 60}ms` }">
      <div class="skeleton-premium h-10 w-10 rounded-lg" />
      <div class="flex-1 space-y-2">
        <div class="skeleton-premium h-4 w-2/5" />
        <div class="skeleton-premium h-3 w-1/4" />
      </div>
      <div class="skeleton-premium h-6 w-16 rounded-full" />
      <div class="skeleton-premium h-8 w-24 rounded-lg" />
    </div>
  </div>

  <!-- ── Detail Page Skeleton (hero + info cards + description) ──── -->
  <div v-else-if="type === 'detail'" class="max-w-4xl mx-auto px-6 py-8 animate-fade-in">
    <!-- Breadcrumb skeleton -->
    <div class="flex items-center gap-2 mb-8">
      <div class="skeleton-premium h-3 w-16" />
      <div class="skeleton-premium h-3 w-4" />
      <div class="skeleton-premium h-3 w-20" />
      <div class="skeleton-premium h-3 w-4" />
      <div class="skeleton-premium h-3 w-24" />
    </div>

    <!-- Hero skeleton -->
    <div class="rounded-2xl overflow-hidden mb-8">
      <div class="bg-slate-200 p-8">
        <div class="flex items-start justify-between">
          <div class="space-y-3 flex-1">
            <div class="skeleton-premium h-8 w-2/5" />
            <div class="flex gap-4">
              <div class="skeleton-premium h-4 w-32" />
              <div class="skeleton-premium h-4 w-24" />
            </div>
          </div>
          <div class="skeleton-premium h-7 w-20 rounded-full" />
        </div>
      </div>
    </div>

    <!-- Info cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
      <div v-for="i in 4" :key="i" class="card-premium p-5">
        <div class="flex items-center gap-4">
          <div class="skeleton-premium h-10 w-10 rounded-xl" />
          <div class="space-y-2 flex-1">
            <div class="skeleton-premium h-3 w-16" />
            <div class="skeleton-premium h-4 w-24" />
          </div>
        </div>
      </div>
    </div>

    <!-- Description skeleton -->
    <div class="card-premium p-5 space-y-2">
      <div class="skeleton-premium h-4 w-24" />
      <div class="skeleton-premium h-3 w-full" />
      <div class="skeleton-premium h-3 w-4/5" />
      <div class="skeleton-premium h-3 w-3/5" />
    </div>
  </div>

  <!-- ── Text block skeleton ───────────────────────────────────────── -->
  <div v-else class="space-y-3">
    <div v-for="i in rows" :key="i" class="skeleton-premium h-4" :style="{ width: `${70 + Math.random() * 30}%` }" />
  </div>
</template>
