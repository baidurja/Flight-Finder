import { pgTable, text, serial, integer, timestamp, boolean, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const flights = pgTable("flights", {
  id: serial("id").primaryKey(),
  airline: text("airline").notNull(),
  flightNumber: text("flight_number").notNull(),
  origin: text("origin").notNull(),
  destination: text("destination").notNull(),
  departureTime: timestamp("departure_time").notNull(),
  arrivalTime: timestamp("arrival_time").notNull(),
  price: doublePrecision("price").notNull(),
  duration: integer("duration").notNull(), // in minutes
  isReturn: boolean("is_return").default(false), // True if this is a return flight
  offerKey: text("offer_key"), // To group outbound + return flights together
});

export const insertFlightSchema = createInsertSchema(flights).omit({ id: true });

export type Flight = typeof flights.$inferSelect;
export type InsertFlight = z.infer<typeof insertFlightSchema>;

// Request type for searching
export const searchFlightsSchema = z.object({
  origin: z.string().min(1, "Origin is required"),
  destination: z.string().min(1, "Destination is required"),
  date: z.string().or(z.date()).transform((val) => new Date(val)),
  returnDate: z.string().or(z.date()).optional().transform((val) => val ? new Date(val) : undefined),
  tripType: z.enum(['one-way', 'round-trip']).default('one-way'),
  travellers: z.coerce.number().min(1).default(1),
});

export type SearchFlightsRequest = z.infer<typeof searchFlightsSchema>;
