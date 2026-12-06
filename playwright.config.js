import { defineConfig } from '@playwright/test'
import { env } from 'node:process'

const port = Number(env.PW_PORT || 4173)
const baseURL = `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: './e2e',
  workers: 3,
  use: { baseURL, viewport: { width: 1440, height: 900 }, screenshot: 'only-on-failure' },
  webServer: {
    command: `npm run ${env.PW_PRODUCTION ? 'preview' : 'dev'} -- --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
  },
})
