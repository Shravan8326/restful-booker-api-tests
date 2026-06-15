import { test, expect } from '@playwright/test';
import { BookingApiClient } from '../utils/apiClient';
import { BOOKING_DATA } from '../utils/testData';

// ─────────────────────────────────────────────────────────────────────────────
// GET Booking Tests
// Author: Sravan Kumar Redapaka
// Covers: Get all bookings, get by ID, get by filters, schema validation
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Restful Booker — GET Booking', () => {
  let api: BookingApiClient;

  test.beforeEach(({ request }) => {
    api = new BookingApiClient(request);
  });

  // ─── TC-GET-001 : Get all bookings ────────────────────────────────────────
  test('TC-GET-001 | GET all bookings should return 200 with array of IDs', async () => {
    const response = await api.getAllBookings();

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);

    // Each item should have a bookingid
    body.forEach((item: { bookingid: number }) => {
      expect(item).toHaveProperty('bookingid');
      expect(typeof item.bookingid).toBe('number');
    });

    console.log(`Total bookings found: ${body.length}`);
  });

  // ─── TC-GET-002 : Get single booking by ID ────────────────────────────────
  test('TC-GET-002 | GET booking by ID should return 200 with correct schema', async () => {
    // First get all bookings to find a valid ID
    const allResponse = await api.getAllBookings();
    const allBookings = await allResponse.json();
    const firstId = allBookings[0].bookingid;

    const response = await api.getBookingById(firstId);
    expect(response.status()).toBe(200);

    const booking = await response.json();

    // Schema validation — verify all required fields exist with correct types
    api.validateBookingSchema(booking);

    // Verify field values are not empty
    expect(booking.firstname.length).toBeGreaterThan(0);
    expect(booking.lastname.length).toBeGreaterThan(0);
    expect(booking.totalprice).toBeGreaterThanOrEqual(0);
    expect(typeof booking.depositpaid).toBe('boolean');
    expect(booking.bookingdates.checkin).toBeTruthy();
    expect(booking.bookingdates.checkout).toBeTruthy();

    console.log(`Booking ${firstId}:`, JSON.stringify(booking, null, 2));
  });

  // ─── TC-GET-003 : Get booking with invalid ID ─────────────────────────────
  test('TC-GET-003 | GET booking with invalid ID should return 404', async () => {
    const response = await api.getBookingById(999999999);
    expect(response.status()).toBe(404);
  });

  // ─── TC-GET-004 : Filter bookings by name ────────────────────────────────
  test('TC-GET-004 | GET bookings filtered by name should return matching results', async () => {
    // First create a booking with known name
    const createResponse = await api.createBooking(BOOKING_DATA.valid);
    const created = await createResponse.json();
    const bookingId = created.bookingid;

    // Filter by name
    const response = await api.getBookingsByName(
      BOOKING_DATA.valid.firstname,
      BOOKING_DATA.valid.lastname
    );

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);

    // Our created booking should be in the results
    const found = body.some((b: { bookingid: number }) => b.bookingid === bookingId);
    expect(found).toBe(true);

    console.log(`Filtered bookings for ${BOOKING_DATA.valid.firstname}: ${body.length} found`);
  });

  // ─── TC-GET-005 : Filter bookings by dates ───────────────────────────────
  test('TC-GET-005 | GET bookings filtered by checkin date should return results', async () => {
    const response = await api.getBookingsByDates(
      BOOKING_DATA.valid.bookingdates.checkin,
      BOOKING_DATA.valid.bookingdates.checkout
    );

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);

    console.log(`Bookings for date range: ${body.length} found`);
  });

  // ─── TC-GET-006 : Schema validation on GET all ───────────────────────────
  test('TC-GET-006 | GET all bookings response should have consistent schema', async () => {
    const response = await api.getAllBookings();
    const bookings = await response.json();

    // Validate schema of first 5 bookings
    const sample = bookings.slice(0, 5);
    for (const item of sample) {
      expect(item).toHaveProperty('bookingid');
      expect(typeof item.bookingid).toBe('number');
    }
  });

});
