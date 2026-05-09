import { http, HttpResponse } from 'msw';

/**
 * Add MSW handlers for your API routes here.
 * Example:
 * http.get(`${API_URL}/items`, () => HttpResponse.json([])),
 */
export const handlers = [
  http.get('https://example.com/health', () => HttpResponse.json({ ok: true })),
];
