// vitest.config.ts
import path from 'path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './vitest.setup.ts',
  },
  resolve: {
    alias: {
      hooks: path.resolve(__dirname, './hooks'),
      components: path.resolve(__dirname, './components'),
    },
  },
})
