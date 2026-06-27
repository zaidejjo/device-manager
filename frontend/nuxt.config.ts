// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxt/icon',
    '@nuxt/eslint',
  ],

  css: ['~/assets/css/theme.css'],

  tailwindcss: {
    config: {
      plugins: [await import('daisyui').then((m) => m.default || m)],
      // ─── Premium Design System ─────────────────────────────────────────
      // We extend Tailwind's default palette rather than replacing it.
      // The accent color is Indigo (violet-leaning) for a sophisticated,
      // memorable brand feel — inspired by Linear and Vercel.
      theme: {
        extend: {
          fontFamily: {
            sans: [
              'Inter',
              'system-ui',
              '-apple-system',
              'Segoe UI',
              'Roboto',
              'Helvetica Neue',
              'Arial',
              'sans-serif',
            ],
          },
          colors: {
            // ── Surface & text tokens ──────────────────────────────────
            surface: {
              DEFAULT: '#ffffff',
              muted: '#f8fafc',
              hover: '#f1f5f9',
              active: '#e2e8f0',
            },
          },
          // ── Subtle shadows that feel premium ──────────────────────────
          boxShadow: {
            'soft': '0 1px 3px 0 rgb(15 23 42 / 0.06), 0 1px 2px -1px rgb(15 23 42 / 0.06)',
            'soft-md':
              '0 4px 6px -1px rgb(15 23 42 / 0.05), 0 2px 4px -2px rgb(15 23 42 / 0.05)',
            'soft-lg':
              '0 10px 15px -3px rgb(15 23 42 / 0.06), 0 4px 6px -4px rgb(15 23 42 / 0.04)',
            'soft-xl':
              '0 20px 25px -5px rgb(15 23 42 / 0.06), 0 8px 10px -6px rgb(15 23 42 / 0.04)',
            'card': '0 1px 3px 0 rgb(15 23 42 / 0.04), 0 1px 2px -1px rgb(15 23 42 / 0.03)',
            'card-hover':
              '0 10px 20px -5px rgb(15 23 42 / 0.08), 0 4px 6px -4px rgb(15 23 42 / 0.04)',
            'sidebar': '4px 0 20px 0 rgb(15 23 42 / 0.08)',
            'navbar': '0 1px 3px 0 rgb(15 23 42 / 0.04)',
          },
          // ── Smooth timing functions ──────────────────────────────────
          transitionTimingFunction: {
            'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
          },
          // ── Custom animation keyframes ────────────────────────────────
          keyframes: {
            'fade-in': {
              '0%': { opacity: '0', transform: 'translateY(8px)' },
              '100%': { opacity: '1', transform: 'translateY(0)' },
            },
            'fade-in-up': {
              '0%': { opacity: '0', transform: 'translateY(16px)' },
              '100%': { opacity: '1', transform: 'translateY(0)' },
            },
            'scale-in': {
              '0%': { opacity: '0', transform: 'scale(0.95)' },
              '100%': { opacity: '1', transform: 'scale(1)' },
            },
            'slide-in-right': {
              '0%': { opacity: '0', transform: 'translateX(16px)' },
              '100%': { opacity: '1', transform: 'translateX(0)' },
            },
            'slide-in-left': {
              '0%': { opacity: '0', transform: 'translateX(-16px)' },
              '100%': { opacity: '1', transform: 'translateX(0)' },
            },
            'skeleton-pulse': {
              '0%, 100%': { opacity: '0.4' },
              '50%': { opacity: '0.8' },
            },
          },
          animation: {
            'fade-in': 'fade-in 0.4s ease-out',
            'fade-in-up': 'fade-in-up 0.5s ease-out',
            'scale-in': 'scale-in 0.2s ease-out',
            'slide-in-right': 'slide-in-right 0.3s ease-out',
            'slide-in-left': 'slide-in-left 0.3s ease-out',
            'skeleton-pulse': 'skeleton-pulse 2s ease-in-out infinite',
          },
        },
      },
    },
  },

  // ── DaisyUI v5 theme overrides ────────────────────────────────────────
  // We let DaisyUI provide component structure (modal, btn, etc.) but
  // override all colour tokens via our theme.css. This avoids fighting
  // DaisyUI's built-in palette while keeping its utility classes.
  app: {
    head: {
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com',
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;450;500;550;600;700&display=swap',
        },
      ],
    },
  },
})
