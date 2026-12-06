import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://northern-byte-library.vercel.app',
    supportFile: false,
    defaultCommandTimeout: 30000,
    requestTimeout: 60000,
    responseTimeout: 60000,
    video: true,
    screenshotOnRunFailure: true,
  },
});