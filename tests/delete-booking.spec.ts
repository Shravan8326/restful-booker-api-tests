import { test, expect } from '@playwright/test';
import { BookingApiClient } from '../utils/apiClient';
import { getAuthToken } from '../utils/authHelper';
import { BOOKING_DATA } from '../utils/testData';

// ─────────────────────────────────────────────────────────────────────────────
// DELETE Booking Tests
// Author: Sravan Kumar Redapaka
// Token generated fresh before every test — never expires
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Restful Booker — DELETE Booking', () => {
  let api: BookingApiClient;
  let bookingId: number;
  let token: string;

  test.beforeEach(async ({ request }) => {
    api = new BookingApiClient(request);

    // Generate fresh token before every test
    token = await getAuthToken(request);

    // Create a fresh booking before every test
    const createResponse = await api.createBooking(BOOKING_DATA.valid);
    const created = await createResponse.json();
    bookingId = created.bookingid;

    console.log(`Test setup: Created booking ${bookingId}, token: ${token}`);
  });

  // ─── TC-DELETE-001 : Delete booking returns 201 ───────────────────────────
  test('TC-DELETE-001 | DELETE booking should return 201', async () => {
    const response = await api.deleteBooking(bookingId, token);

    // Restful Booker returns 201 for successful delete (unusual but correct for this API)
    expect(response.status()).toBe(201);

    console.log(`Deleted booking ${bookingId} successfully`);
  });

  // ─── TC-DELETE-002 : Deleted booking returns 404 on GET ───────────────────
  test('TC-DELETE-002 | Deleted booking should return 404 on GET', async () => {
    // Delete the booking
    await api.deleteBooking(bookingId, token);

    // Verify it no longer exists
    const getResponse = await api.getBookingById(bookingId);
    expect(getResponse.status()).toBe(404);

    console.log(`Verified booking ${bookingId} is deleted — GET returns 404`);
  });

  // ─── TC-DELETE-003 : Full lifecycle — Create → Verify → Delete → Verify ──
  test('TC-DELETE-003 | Full lifecycle: Create → GET → DELETE → GET 404', async () => {
    // Step 1: Create
    const createResponse = await api.createBooking(BOOKING_DATA.valid);
    expect(createResponse.status()).toBe(200);
    const created = await createResponse.json();
    const id = created.bookingid;

    // Step 2: Verify it exists
    const getResponse = await api.getBookingById(id);
    expect(getResponse.status()).toBe(200);

    // Step 3: Delete
    const deleteResponse = await api.deleteBooking(id, token);
    expect(deleteResponse.status()).toBe(201);

    // Step 4: Verify it's gone
    const afterDelete = await api.getBookingById(id);
    expect(afterDelete.status()).toBe(404);

    console.log(`Full lifecycle test passed for booking ${id}`);
  });

  // ─── TC-DELETE-004 : Negative — Delete without token returns 403 ──────────
  test('TC-DELETE-004 | DELETE without auth token should return 403', async () => {
    const response = await api.deleteBooking(bookingId, 'invalid_token');
    expect(response.status()).toBe(403);
  });

  // ─── TC-DELETE-005 : Negative — Delete already deleted booking ───────────
  test('TC-DELETE-005 | DELETE already deleted booking should return 405', async () => {
    // Delete once
    await api.deleteBooking(bookingId, token);

    // Try to delete again
    const response = await api.deleteBooking(bookingId, token);
    expect(response.status()).toBe(405);
  });

});
