<script setup lang="ts">
/*
 * ─── UiConfirmModal ─────────────────────────────────────────────────
 * A confirmation dialog with backdrop blur, smooth enter/exit, and
 * visual hierarchy for destructive vs. benign actions.
 *
 * Design: Premium modal with backdrop blur, clear iconography, and
 * proper button hierarchy. Uses DaisyUI's <dialog> element with
 * custom styling.
 *
 * Usage:
 *   <UiConfirmModal
 *     ref="deleteModal"
 *     title="Delete Device"
 *     message="Are you sure you want to delete {{ device.name }}?"
 *     confirm-label="Delete"
 *     :danger="true"
 *     :loading="isDeleting"
 *     @confirm="handleDelete"
 *   />
 */

const props = withDefaults(
  defineProps<{
    title?: string
    message?: string
    confirmLabel?: string
    cancelLabel?: string
    iconType?: 'danger' | 'warning' | 'info'
    danger?: boolean
    loading?: boolean
  }>(),
  {
    title: 'Confirm',
    message: 'Are you sure?',
    confirmLabel: 'Confirm',
    cancelLabel: 'Cancel',
    iconType: 'info',
    danger: false,
    loading: false,
  },
)

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()

// ── Template ref for the dialog element ────────────────────────────
const dialogRef = ref<HTMLDialogElement>()

// ── Icon config per type ───────────────────────────────────────────
const iconConfig = computed(() => {
  const configs = {
    danger: {
      bg: 'bg-rose-100',
      color: 'text-rose-600',
      path: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
    },
    warning: {
      bg: 'bg-amber-100',
      color: 'text-amber-600',
      path: 'M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    },
    info: {
      bg: 'bg-indigo-100',
      color: 'text-indigo-600',
      path: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    },
  }
  return configs[props.iconType] || configs.info
})

// ── Expose open / close methods to parent ──────────────────────────
function open() {
  dialogRef.value?.showModal()
}

function close() {
  dialogRef.value?.close()
}

function onCancel() {
  close()
  emit('cancel')
}

function onConfirm() {
  emit('confirm')
}

// Handle backdrop click
function onBackdropClick(e: MouseEvent) {
  if (e.target === dialogRef.value) {
    onCancel()
  }
}

defineExpose({ open, close })
</script>

<template>
  <dialog
    ref="dialogRef"
    class="modal modal-premium"
    @click="onBackdropClick"
    @cancel.prevent="onCancel"
  >
    <div class="modal-box max-w-md animate-scale-in">
      <!-- Icon -->
      <div class="flex items-start gap-4">
        <div
          class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl"
          :class="iconConfig.bg"
        >
          <svg
            class="h-6 w-6"
            :class="iconConfig.color"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path :d="iconConfig.path" />
          </svg>
        </div>
        <div class="flex-1">
          <h3 class="text-lg font-semibold text-slate-900">
            {{ title }}
          </h3>
          <p class="mt-1.5 text-sm leading-relaxed text-slate-500">
            {{ message }}
          </p>
        </div>
      </div>

      <!-- Actions -->
      <div class="mt-8 flex items-center justify-end gap-3">
        <button
          type="button"
          class="btn btn-ghost btn-sm rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-100"
          :disabled="loading"
          @click="onCancel"
        >
          {{ cancelLabel }}
        </button>
        <button
          type="button"
          class="btn btn-sm rounded-lg border-none px-5 text-sm font-semibold text-white shadow-sm transition-all duration-200"
          :class="
            danger
              ? 'bg-rose-600 hover:bg-rose-700 disabled:bg-rose-300'
              : 'bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300'
          "
          :disabled="loading"
          @click="onConfirm"
        >
          <span v-if="loading" class="loading loading-spinner loading-xs" />
          <svg v-else class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path v-if="danger" d="M5 13l4 4L19 7" />
            <path v-else d="M5 13l4 4L19 7" />
          </svg>
          {{ loading ? 'Processing...' : confirmLabel }}
        </button>
      </div>
    </div>
  </dialog>
</template>
