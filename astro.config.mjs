// @ts-check
import { defineConfig } from 'astro/config'
export default defineConfig({
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "/src/styles/const.scss" as *;`
        }
      }
    }
  }
})
