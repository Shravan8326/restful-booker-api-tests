// ─────────────────────────────────────────────────────────────────────────────
// Test Data — Restful Booker API
// Author: Sravan Kumar Redapaka
// ─────────────────────────────────────────────────────────────────────────────

export const AUTH_CREDENTIALS = {
  username: 'admin',
  password: 'password123',
};

export const BASE_URL = 'https://restful-booker.herokuapp.com';

export const BOOKING_DATA = {
  valid: {
    firstname:     'Sravan',
    lastname:      'Redapaka',
    totalprice:    500,
    depositpaid:   true,
    bookingdates: {
      checkin:  '2026-07-01',
      checkout: '2026-07-07',
    },
    additionalneeds: 'Breakfast',
  },

  updated: {
    firstname:     'Sravan Kumar',
    lastname:      'Redapaka',
    totalprice:    750,
    depositpaid:   false,
    bookingdates: {
      checkin:  '2026-08-01',
      checkout: '2026-08-10',
    },
    additionalneeds: 'Breakfast and Dinner',
  },

  partial: {
    firstname:  'Updated Sravan',
    totalprice: 999,
  },

  invalid: {
    missingFirstname: {
      lastname:    'Redapaka',
      totalprice:  200,
      depositpaid: true,
      bookingdates: {
        checkin:  '2026-07-01',
        checkout: '2026-07-07',
      },
    },
    invalidDates: {
      firstname:   'Sravan',
      lastname:    'Redapaka',
      totalprice:  200,
      depositpaid: true,
      bookingdates: {
        checkin:  'not-a-date',
        checkout: 'not-a-date',
      },
    },
  },
};

// Expected schema for a booking response
export const BOOKING_SCHEMA = {
  requiredFields: [
    'firstname',
    'lastname',
    'totalprice',
    'depositpaid',
    'bookingdates',
  ],
  bookingdatesFields: ['checkin', 'checkout'],
  fieldTypes: {
    firstname:   'string',
    lastname:    'string',
    totalprice:  'number',
    depositpaid: 'boolean',
    bookingdates: 'object',
  },
};
