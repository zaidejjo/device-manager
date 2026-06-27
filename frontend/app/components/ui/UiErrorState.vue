<script setup lang="ts">
/*
 * ─── UiErrorState ───────────────────────────────────────────────────
 * Friendly error state that's helpful, not scary.
 *
 * Design: Soft rose/red tones, non-alarming icon, clear action.
 * The error message is shown but de-emphasized — the focus is on
 * the action the user can take.
 *
 * Usage:
 *   <UiErrorState
 *     message="Failed to load devices"
 *     :error="error"
 *     @retry="refresh"
 *   />
 */

const props = defineProps<{
  title?: string
  message?: string
  error?: string
}>()

const emit = defineEmits<{
  retry: []
  back: []
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center py-16 px-6 animate-fade-in-up">
    <!-- Icon -->
    <div class="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-rose-50 shadow-soft">
      <svg
        class="h-10 w-10 text-rose-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    </div>

    <!-- Title -->
    <h3 class="text-lg font-semibold text-slate-900">
      {{ title || 'Something went wrong' }}
    </h3>

    <!-- Message -->
    <p v-if="message" class="mt-1.5 max-w-sm text-center text-sm text-slate-500">
      {{ message }}
    </p>

    <!-- Technical error (collapsible / de-emphasized) -->
    <p
      v-if="error"
      class="mt-2 max-w-xs text-center text-xs text-slate-400 font-mono"
    >
      {{ error }}
    </p>

    <!-- Actions -->
    <div class="mt-6 flex items-center gap-3">
      <button
        @click="$emit('retry')"
        class="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition-all duration-200 hover:bg-indigo-700 hover:shadow-lg active:scale-[0.97]"
      >
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Try Again
      </button>
      <button
        @click="$emit('back')"
        class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 active:scale-[0.97]"
      >
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Go Back
      </button>
    </div>
  </div>
</template>
