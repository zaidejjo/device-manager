<script setup lang="ts">
/*
 * ─── Root App Component ───────────────────────────────────────────
 * We delegate layout to ~/layouts/default.vue so every page gets
 * the sidebar navigation automatically. Page-level transitions are
 * handled by Nuxt's <NuxtPage> with our custom CSS from theme.css.
 */
useSeoMeta({
  titleTemplate: '%s | Device Manager',
  defaultTitle: 'Device Manager',
})
</script>

<template>
  <!--
    The <NuxtLayout> wrapper auto-resolves layouts/default.vue.
    <NuxtPage> renders the current route with built-in transitions.
  -->
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
