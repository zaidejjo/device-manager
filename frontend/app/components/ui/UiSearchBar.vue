<script setup lang="ts">
/*
 * ─── UiSearchBar ────────────────────────────────────────────────────
 * Clean search input with icon, clear button, and keyboard shortcut.
 *
 * Design: Minimal, bordered input with subtle focus ring.
 * Includes a "⌘K" hint for discoverability.
 *
 * Usage:
 *   <UiSearchBar v-model="searchQuery" placeholder="Search devices..." />
 */

const props = withDefaults(
  defineProps<{
    modelValue?: string
    placeholder?: string
  }>(),
  {
    modelValue: '',
    placeholder: 'Search...',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const inputRef = ref<HTMLInputElement>()

function onInput(e: Event) {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
}

function clear() {
  emit('update:modelValue', '')
  inputRef.value?.focus()
}

// Focus on Ctrl+K / Cmd+K
function onKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault()
    inputRef.value?.focus()
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="relative">
    <!-- Search icon -->
    <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
      <svg class="h-4 w-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    </div>

    <!-- Input -->
    <input
      ref="inputRef"
      :value="modelValue"
      type="text"
      :placeholder="placeholder"
      class="input input-focus-ring h-10 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-20 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-200"
      @input="onInput"
    />

    <!-- Right side: clear + keyboard hint -->
    <div class="absolute inset-y-0 right-0 flex items-center gap-1.5 pr-3">
      <!-- Clear button -->
      <button
        v-if="modelValue"
        type="button"
        class="btn btn-ghost btn-xs btn-square rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600"
        aria-label="Clear search"
        @click="clear"
      >
        <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>

      <!-- Keyboard shortcut hint -->
      <kbd
        v-else
        class="hidden rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-medium text-slate-400 sm:inline-block"
      >
        <span class="text-xs">⌘</span>K
      </kbd>
    </div>
  </div>
</template>
