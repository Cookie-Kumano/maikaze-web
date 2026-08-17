import { defineConfig } from 'astro/config'
export default defineConfig({
  vite: {
    css: {
      lightningcss: {
        drafts: { customMedia: true },
      },
    },
  },
})