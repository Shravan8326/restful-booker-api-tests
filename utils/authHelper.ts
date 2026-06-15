import { APIRequestContext } from '@playwright/test';
import { AUTH_CREDENTIALS } from './testData';

// ─────────────────────────────────────────────────────────────────────────────
// Auth Helper
// Generates a fresh token before every test that needs it.
// Tokens on Restful Booker expire quickly — always generate fresh.
// ─────────────────────────────────────────────────────────────────────────────

export async function getAuthToken(request: APIRequestContext): Promise<string> {
  const response = await request.post('/auth', {
    data: {
      username: AUTH_CREDENTIALS.username,
      password: AUTH_CREDENTIALS.password,
    },
  });

  if (!response.ok()) {
    throw new Error(`Failed to get auth token. Status: ${response.status()}`);
  }

  const body = await response.json();

  if (!body.token) {
    throw new Error('Auth response did not contain a token');
  }

  return body.token;
}
