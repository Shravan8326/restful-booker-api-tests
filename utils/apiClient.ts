import { APIRequestContext, APIResponse } from '@playwright/test';

// ─────────────────────────────────────────────────────────────────────────────
// API Client — Restful Booker
// Author: Sravan Kumar Redapaka
// Centralizes all API calls — similar to POM but for APIs
// ─────────────────────────────────────────────────────────────────────────────

export class BookingApiClient {
  constructor(private readonly request: APIRequestContext) {}

  // ─── Health ────────────────────────────────────────────────────────────────

  async ping(): Promise<APIResponse> {
    return this.request.get('/ping');
  }

  // ─── Auth ──────────────────────────────────────────────────────────────────

  async createToken(username: string, password: string): Promise<APIResponse> {
    return this.request.post('/auth', {
      data: { username, password },
    });
  }

  // ─── GET ───────────────────────────────────────────────────────────────────

  async getAllBookings(): Promise<APIResponse> {
    return this.request.get('/booking');
  }

  async getBookingById(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`);
  }

  async getBookingsByName(firstname: string, lastname: string): Promise<APIResponse> {
    return this.request.get('/booking', {
      params: { firstname, lastname },
    });
  }

  async getBookingsByDates(checkin: string, checkout: string): Promise<APIResponse> {
    return this.request.get('/booking', {
      params: { checkin, checkout },
    });
  }

  // ─── POST ──────────────────────────────────────────────────────────────────

  async createBooking(data: object): Promise<APIResponse> {
    return this.request.post('/booking', { data });
  }

  // ─── PUT ───────────────────────────────────────────────────────────────────

  async updateBooking(id: number, data: object, token: string): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, {
      data,
      headers: {
        'Cookie': `token=${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });
  }

  // ─── PATCH ─────────────────────────────────────────────────────────────────

  async partialUpdateBooking(id: number, data: object, token: string): Promise<APIResponse> {
    return this.request.patch(`/booking/${id}`, {
      data,
      headers: {
        'Cookie': `token=${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });
  }

  // ─── DELETE ────────────────────────────────────────────────────────────────

  async deleteBooking(id: number, token: string): Promise<APIResponse> {
    return this.request.delete(`/booking/${id}`, {
      headers: {
        'Cookie': `token=${token}`,
      },
    });
  }

  // ─── Schema validation helper ─────────────────────────────────────────────

  validateBookingSchema(booking: Record<string, unknown>): void {
    const requiredFields = [
      'firstname', 'lastname', 'totalprice', 'depositpaid', 'bookingdates',
    ];

    // Check all required fields exist
    for (const field of requiredFields) {
      if (!(field in booking)) {
        throw new Error(`Missing required field: ${field}`);
      }
    }

    // Check field types
    if (typeof booking.firstname   !== 'string')  throw new Error('firstname must be string');
    if (typeof booking.lastname    !== 'string')  throw new Error('lastname must be string');
    if (typeof booking.totalprice  !== 'number')  throw new Error('totalprice must be number');
    if (typeof booking.depositpaid !== 'boolean') throw new Error('depositpaid must be boolean');
    if (typeof booking.bookingdates !== 'object') throw new Error('bookingdates must be object');

    // Check bookingdates fields
    const dates = booking.bookingdates as Record<string, unknown>;
    if (!('checkin' in dates))  throw new Error('bookingdates missing checkin');
    if (!('checkout' in dates)) throw new Error('bookingdates missing checkout');
  }
}
