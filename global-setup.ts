import type { FullConfig } from '@playwright/test';
import { env } from './config/env';

/**
 * Resets the test environment once before the whole run:
 * POST /api/v1/test/reset restores the seed data and the pool of test accounts
 * and ends all existing sessions.
 */
export default async function globalSetup(config: FullConfig): Promise<void> {
  // new URL() fails fast on a malformed address (e.g. a missing https://)
  const resetUrl = new URL('/api/v1/test/reset', env.baseUrl);

  const response = await fetch(resetUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Reset-Token': env.resetToken,
    },
    // one account per worker + one spare account for read-only checks
    body: JSON.stringify({ userCount: config.workers + 1 }),
    // a redirect would turn the POST into a GET; fail instead of resetting nothing
    redirect: 'error',
  });

  if (!response.ok) {
    throw new Error(
      `Environment reset failed: HTTP ${response.status} ${await response.text()}`,
    );
  }

  const result = (await response.json()) as { products: number; users: number };
  console.log(
    `Environment reset: ${result.products} products, ${result.users} test accounts`,
  );
}
