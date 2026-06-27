<script setup lang="ts">
/*
 * ─── Default Layout — Sidebar Shell ─────────────────────────────────
 * Design inspiration: Linear + Vercel dashboards.
 *
 * • Fixed sidebar (dark slate) with icon + text nav items
 * • Active route is highlighted with indigo accent
 * • Mobile: off-canvas sidebar triggered by hamburger
 * • Main content area has a subtle background and max-width
 * • All page content is wrapped in a scrollable container
 */

const route = useRoute()
const isSidebarOpen = ref(false)

// ── Close sidebar on route change (mobile) ───────────────────────────
watch(
  () => route.path,
  () => {
    isSidebarOpen.value = false
  },
)

// ── Close sidebar on Escape key ─────────────────────────────────────
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') isSidebarOpen.value = false
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))

// ── Navigation items ────────────────────────────────────────────────
interface NavItem {
  label: string
  to: string
  icon: string // SVG path
  exact?: boolean
}

const navItems: NavItem[] = [
  {
    label: 'Home',
    to: '/',
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    exact: true,
  },
  {
    label: 'Devices',
    to: '/devices',
    icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z',
  },
  {
    label: 'Locations',
    to: '/locations',
    icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z',
  },
]

function isActive(item: NavItem): boolean {
  if (item.exact) return route.path === item.to
  return route.path.startsWith(item.to)
}
</script>

<template>
  <div class="flex min-h-screen bg-surface-muted">
    <!-- ════════════════════════════════════════════════════════════════
         SIDEBAR OVERLAY (mobile)
         ════════════════════════════════════════════════════════════════ -->
    <div
      class="sidebar-overlay lg:hidden"
      :class="{ open: isSidebarOpen }"
      @click="isSidebarOpen = false"
      aria-hidden="true"
    />

    <!-- ════════════════════════════════════════════════════════════════
         SIDEBAR
         ════════════════════════════════════════════════════════════════ -->
    <aside
      class="fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#0f172a] shadow-sidebar transition-transform duration-300 ease-smooth lg:static lg:translate-x-0"
      :class="isSidebarOpen ? 'translate-x-0' : '-translate-x-full'"
      role="navigation"
      aria-label="Main navigation"
    >
      <!-- ── Logo / Brand ─────────────────────────────────────────── -->
      <div class="flex h-16 items-center gap-3 px-6 border-b border-white/10">
        <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/20">
          <svg class="h-4 w-4 text-white" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
          </svg>
        </div>
        <div>
          <span class="text-sm font-semibold text-white tracking-tight">Device Manager</span>
          <span class="block text-[11px] text-slate-400 font-medium tracking-wide uppercase">Dashboard</span>
        </div>
      </div>

      <!-- ── Nav items ────────────────────────────────────────────── -->
      <nav class="flex-1 space-y-1 px-3 py-6">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200"
          :class="
            isActive(item)
              ? 'bg-indigo-500/15 text-indigo-300 shadow-sm'
              : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
          "
        >
          <!-- Icon -->
          <svg
            class="h-5 w-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
            :class="isActive(item) ? 'text-indigo-400' : 'text-slate-500'"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path :d="item.icon" />
          </svg>
          <span>{{ item.label }}</span>

          <!-- Active indicator dot -->
          <span
            v-if="isActive(item)"
            class="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-sm shadow-indigo-400/50"
          />
        </NuxtLink>
      </nav>

      <!-- ── Footer ──────────────────────────────────────────────── -->
      <div class="border-t border-white/10 px-6 py-4">
        <p class="text-xs text-slate-500">
          &copy; {{ new Date().getFullYear() }} Device Manager
        </p>
      </div>
    </aside>

    <!-- ════════════════════════════════════════════════════════════════
         MAIN CONTENT
         ════════════════════════════════════════════════════════════════ -->
    <div class="flex min-h-screen flex-1 flex-col">
      <!-- ── Top bar (mobile only) ────────────────────────────────── -->
      <header class="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-slate-200 bg-white/80 backdrop-blur-md px-4 shadow-navbar lg:hidden">
        <button
          type="button"
          class="btn btn-ghost btn-square btn-sm text-slate-600"
          aria-label="Toggle sidebar"
          @click="isSidebarOpen = !isSidebarOpen"
        >
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path v-if="!isSidebarOpen" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <span class="text-sm font-semibold text-slate-800">Device Manager</span>
      </header>

      <!-- ── Page Content ────────────────────────────────────────── -->
      <main class="flex-1">
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped>
/* ── Smooth active indicator animation ──────────────────────────── */
.sidebar-overlay {
  transition: opacity 0.3s ease;
}
</style>
