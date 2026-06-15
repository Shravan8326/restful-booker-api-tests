import { test, expect } from '@playwright/test';
import { BookingApiClient } from '../utils/apiClient';
import { AUTH_CREDENTIALS } from '../utils/testData';

// ─────────────────────────────────────────────────────────────────────────────
// Health Check & Auth Tests
// Author: Sravan Kumar Redapaka
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Restful Booker — Health Check & Auth', () => {
  let api: BookingApiClient;

  test.beforeEach(({ request }) => {
    api = new BookingApiClient(request);
  });

  // ─── TC-HEALTH-001 : API is alive ─────────────────────────────────────────
  test('TC-HEALTH-001 | Ping should return 201 — API is alive', async () => {
    const response = await api.ping();
    expect(response.status()).toBe(201);
  });

  // ─── TC-AUTH-001 : Valid credentials return token ─────────────────────────
  test('TC-AUTH-001 | Valid credentials should return an auth token', async () => {
    const response = await api.createToken(
      AUTH_CREDENTIALS.username,
      AUTH_CREDENTIALS.password
    );

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('token');
    expect(typeof body.token).toBe('string');
    expect(body.token.length).toBeGreaterThan(0);

    console.log(`Auth token received: ${body.token}`);
  });

  // ─── TC-AUTH-002 : Invalid credentials return bad credentials ─────────────
  test('TC-AUTH-002 | Invalid credentials should return bad credentials message', async () => {
    const response = await api.createToken('wrong_user', 'wrong_password');

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.reason).toBe('Bad credentials');
  });

  // ─── TC-AUTH-003 : Empty credentials ──────────────────────────────────────
  test('TC-AUTH-003 | Empty credentials should return bad credentials message', async () => {
    const response = await api.createToken('', '');

    const body = await response.json();
    expect(body.reason).toBe('Bad credentials');
  });

});
