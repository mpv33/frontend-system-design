/// <reference types="vitest/config" />
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@shared': path.resolve(import.meta.dirname, 'shared'),
      '@problems': path.resolve(import.meta.dirname, 'problems'),
    },
  },
  test: {
    projects: [
      {
        extends: true,
        plugins: [
          // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
          storybookTest({ configDir: path.join(import.meta.dirname, '.storybook') }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            // Set PLAYWRIGHT_CHANNEL=chrome to use the installed Chrome where Playwright's Chromium is unsupported (e.g. macOS 12).
            provider: playwright({
              launchOptions: { channel: process.env.PLAYWRIGHT_CHANNEL },
            }),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
})
