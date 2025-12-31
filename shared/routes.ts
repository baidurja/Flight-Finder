import { z } from 'zod';
import { insertFlightSchema, searchFlightsSchema, flights } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  flights: {
    search: {
      method: 'GET' as const,
      path: '/api/flights/search',
      input: z.object({
        origin: z.string(),
        destination: z.string(),
        date: z.string(),
        travellers: z.string().optional()
      }),
      responses: {
        200: z.array(z.custom<typeof flights.$inferSelect>()),
        400: errorSchemas.validation,
      },
    },
    // For MVP, we can just return a list of popular airports
    airports: {
      method: 'GET' as const,
      path: '/api/airports',
      responses: {
        200: z.array(z.string()),
      }
    }
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type SearchFlightsInput = z.infer<typeof api.flights.search.input>;
