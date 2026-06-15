import { test, expect } from '@playwright/test';
import { BookingApiClient } from '../utils/apiClient';
import { BOOKING_DATA } from '../utils/testData';

// ─────────────────────────────────────────────────────────────────────────────
// POST — Create Booking Tests
// Author: Sravan Kumar Redapaka
// Covers: Create booking, schema validation, negative scenarios
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Restful Booker — POST Create Booking', () => {
  let api: BookingApiClient;

  test.beforeEach(({ request }) => {
    api = new BookingApiClient(request);
  });

  // ─── TC-POST-001 : Create booking with valid data ─────────────────────────
  test('TC-POST-001 | POST create booking should return 200 with bookingid', async () => {
    const response = await api.createBooking(BOOKING_DATA.valid);

    expect(response.status()).toBe(200);

    const body = await response.json();

    // Response should have bookingid and booking object
    expect(body).toHaveProperty('bookingid');
    expect(body).toHaveProperty('booking');
    expect(typeof body.bookingid).toBe('number');

    console.log(`Created booking ID: ${body.bookingid}`);
  });

  // ─── TC-POST-002 : Created booking data matches what was sent ─────────────
  test('TC-POST-002 | Created booking should return same data that was sent', async () => {
    const response = await api.createBooking(BOOKING_DATA.valid);
    const body = await response.json();
    const booking = body.booking;

    // Verify response data matches what we sent — data capture & compare pattern
    expect(booking.firstname).toBe(BOOKING_DATA.valid.firstname);
    expect(booking.lastname).toBe(BOOKING_DATA.valid.lastname);
    expect(booking.totalprice).toBe(BOOKING_DATA.valid.totalprice);
    expect(booking.depositpaid).toBe(BOOKING_DATA.valid.depositpaid);
    expect(booking.bookingdates.checkin).toBe(BOOKING_DATA.valid.bookingdates.checkin);
    expect(booking.bookingdates.checkout).toBe(BOOKING_DATA.valid.bookingdates.checkout);
    expect(booking.additionalneeds).toBe(BOOKING_DATA.valid.additionalneeds);
  });

  // ─── TC-POST-003 : Schema validation on created booking ───────────────────
  test('TC-POST-003 | Created booking response should match expected schema', async () => {
    const response = await api.createBooking(BOOKING_DATA.valid);
    const body = await response.json();

    // Validate the booking object schema
    api.validateBookingSchema(body.booking);
  });

  // ─── TC-POST-004 : Created booking is retrievable by GET ──────────────────
  test('TC-POST-004 | Created booking should be retrievable by GET', async () => {
    // Create a booking
    const createResponse = await api.createBooking(BOOKING_DATA.valid);
    const created = await createResponse.json();
    const bookingId = created.bookingid;

    // Retrieve the same booking
    const getResponse = await api.getBookingById(bookingId);
    expect(getResponse.status()).toBe(200);

    const retrieved = await getResponse.json();

    // Verify retrieved data matches what we created
    expect(retrieved.firstname).toBe(BOOKING_DATA.valid.firstname);
    expect(retrieved.lastname).toBe(BOOKING_DATA.valid.lastname);
    expect(retrieved.totalprice).toBe(BOOKING_DATA.valid.totalprice);

    console.log(`Created and retrieved booking ${bookingId} successfully`);
  });

  // ─── TC-POST-005 : Create booking without additionalneeds (optional field) ─
  test('TC-POST-005 | Create booking without optional additionalneeds should succeed', async () => {
    const dataWithoutNeeds = {
      firstname:   'Sravan',
      lastname:    'Redapaka',
      totalprice:  300,
      depositpaid: true,
      bookingdates: {
        checkin:  '2026-09-01',
        checkout: '2026-09-05',
      },
    };

    const response = await api.createBooking(dataWithoutNeeds);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('bookingid');
  });

  // ─── TC-POST-006 : Negative — Create booking without firstname ────────────
  test('TC-POST-006 | Create booking without firstname should return 500', async () => {
    const response = await api.createBooking(BOOKING_DATA.invalid.missingFirstname);
    // API returns 500 for missing required fields
    expect(response.status()).toBe(500);
  });

  // ─── TC-POST-007 : Create multiple bookings — each gets unique ID ─────────
  test('TC-POST-007 | Multiple bookings should each get unique IDs', async () => {
    const response1 = await api.createBooking(BOOKING_DATA.valid);
    const response2 = await api.createBooking(BOOKING_DATA.valid);

    const body1 = await response1.json();
    const body2 = await response2.json();

    expect(body1.bookingid).not.toBe(body2.bookingid);
    console.log(`Booking 1 ID: ${body1.bookingid}, Booking 2 ID: ${body2.bookingid}`);
  });

});
