import type { FullConfig } from '@playwright/test';

/**
 * Resets the test environment once before the whole run:
 * POST /api/v1/test/reset restores the seed data and the pool of test accounts
 * and ends all existing sessions.
 */
export default async function globalSetup(config: FullConfig): Promise<void> {
  const baseUrl = process.env.BASE_URL ?? config.projects[0]?.use.baseURL;
  const resetToken = process.env.RESET_TOKEN;

  const missing = [!baseUrl && 'BASE_URL', !resetToken && 'RESET_TOKEN'].filter(
    Boolean,
  );
  if (missing.length > 0) {
    throw new Error(`Missing required configuration: ${missing.join(', ')}`);
  }

  // new URL() fails fast on a malformed address (e.g. a missing https://)
  const resetUrl = new URL('/api/v1/test/reset', baseUrl);

  const response = await fetch(resetUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Reset-Token': resetToken!,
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
