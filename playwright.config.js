import { defineConfig } from '@playwright/test'
export default defineConfig({ testDir: process.env.SUITE ?? '.', // one suite per run: two runs must not scan each other's results
   fullyParallel: true, workers: 3, reporter: 'json', expect: { timeout: 1500 },
  use: { trace: 'retain-on-failure', launchOptions: process.env.CHROME ? { executablePath: process.env.CHROME } : {} } })
