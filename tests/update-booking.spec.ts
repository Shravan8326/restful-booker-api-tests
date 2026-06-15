import { test, expect } from '@playwright/test';
import { BookingApiClient } from '../utils/apiClient';
import { getAuthToken } from '../utils/authHelper';
import { BOOKING_DATA } from '../utils/testData';

// ─────────────────────────────────────────────────────────────────────────────
// PUT & PATCH — Update Booking Tests
// Author: Sravan Kumar Redapaka
// Token generated fresh before every test — never expires
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Restful Booker — PUT/PATCH Update Booking', () => {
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

  // ─── TC-PUT-001 : Full update with PUT ────────────────────────────────────
  test('TC-PUT-001 | PUT update booking should return 200 with updated data', async () => {
    const response = await api.updateBooking(bookingId, BOOKING_DATA.updated, token);

    expect(response.status()).toBe(200);

    const body = await response.json();

    // Verify updated data matches what we sent
    expect(body.firstname).toBe(BOOKING_DATA.updated.firstname);
    expect(body.lastname).toBe(BOOKING_DATA.updated.lastname);
    expect(body.totalprice).toBe(BOOKING_DATA.updated.totalprice);
    expect(body.depositpaid).toBe(BOOKING_DATA.updated.depositpaid);
    expect(body.bookingdates.checkin).toBe(BOOKING_DATA.updated.bookingdates.checkin);
    expect(body.bookingdates.checkout).toBe(BOOKING_DATA.updated.bookingdates.checkout);

    console.log(`Updated booking ${bookingId}:`, JSON.stringify(body, null, 2));
  });

  // ─── TC-PUT-002 : Updated data is persisted — verify with GET ────────────
  test('TC-PUT-002 | PUT update should persist — verify with GET', async () => {
    // Update booking
    await api.updateBooking(bookingId, BOOKING_DATA.updated, token);

    // Verify with GET
    const getResponse = await api.getBookingById(bookingId);
    expect(getResponse.status()).toBe(200);

    const retrieved = await getResponse.json();
    expect(retrieved.firstname).toBe(BOOKING_DATA.updated.firstname);
    expect(retrieved.totalprice).toBe(BOOKING_DATA.updated.totalprice);
  });

  // ─── TC-PUT-003 : Schema validation on updated response ───────────────────
  test('TC-PUT-003 | PUT update response should match booking schema', async () => {
    const response = await api.updateBooking(bookingId, BOOKING_DATA.updated, token);
    const body = await response.json();
    api.validateBookingSchema(body);
  });

  // ─── TC-PUT-004 : Negative — PUT without token returns 403 ────────────────
  test('TC-PUT-004 | PUT without auth token should return 403 Forbidden', async () => {
    const response = await api.updateBooking(bookingId, BOOKING_DATA.updated, 'invalid_token');
    expect(response.status()).toBe(403);
  });

  // ─── TC-PUT-005 : Negative — PUT with invalid booking ID ──────────────────
  test('TC-PUT-005 | PUT with invalid booking ID should return 405', async () => {
    const response = await api.updateBooking(999999999, BOOKING_DATA.updated, token);
    expect(response.status()).toBe(405);
  });

  // ─── TC-PATCH-001 : Partial update with PATCH ─────────────────────────────
  test('TC-PATCH-001 | PATCH partial update should update only sent fields', async () => {
    const response = await api.partialUpdateBooking(
      bookingId,
      BOOKING_DATA.partial,
      token
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    // Verify patched fields are updated
    expect(body.firstname).toBe(BOOKING_DATA.partial.firstname);
    expect(body.totalprice).toBe(BOOKING_DATA.partial.totalprice);

    // Verify non-patched fields are preserved from original
    expect(body.lastname).toBe(BOOKING_DATA.valid.lastname);
    expect(body.depositpaid).toBe(BOOKING_DATA.valid.depositpaid);
  });

  // ─── TC-PATCH-002 : Negative — PATCH without token returns 403 ────────────
  test('TC-PATCH-002 | PATCH without auth token should return 403 Forbidden', async () => {
    const response = await api.partialUpdateBooking(
      bookingId,
      BOOKING_DATA.partial,
      'invalid_token'
    );
    expect(response.status()).toBe(403);
  });

});
