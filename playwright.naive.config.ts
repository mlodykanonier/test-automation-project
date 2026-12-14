import { defineConfig } from '@playwright/test';
import baseConfig from './playwright.config';

/**
 * Stage 2 experiment only: runs the naive version in ./tests-naive.
 * Same settings as the main config (reset, baseURL, workers, browser).
 * Usage: npx playwright test -c playwright.naive.config.ts
 */
export default defineConfig(baseConfig, {
  testDir: './tests-naive',
});
