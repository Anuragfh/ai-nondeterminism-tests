import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  workers: 4,
  use: { baseURL: process.env.BASE_URL || 'http://localhost:3000' },
  // Starts the mock AI automatically. Remove this block to test a real endpoint via BASE_URL.
  webServer: process.env.BASE_URL
    ? undefined
    : { command: 'node mock-ai-server.js', port: 3000, reuseExistingServer: true },
});
