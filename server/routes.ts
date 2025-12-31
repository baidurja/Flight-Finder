import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { searchFlightsSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get(api.flights.search.path, async (req, res) => {
    try {
      // Validate query params using the schema
      // We need to construct a robust object from query params for validation
      const dateStr = req.query.date as string;
      
      const queryParams = {
        origin: req.query.origin,
        destination: req.query.destination,
        date: dateStr ? new Date(dateStr) : undefined,
        travellers: req.query.travellers ? parseInt(req.query.travellers as string) : 1
      };
      
      const params = searchFlightsSchema.parse(queryParams);
      const flights = await storage.searchFlights(params);
      res.json(flights);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      // Log error but return generic message
      console.error(err);
      res.status(500).json({ message: "Failed to search flights" });
    }
  });

  app.get(api.flights.airports.path, async (req, res) => {
    const airports = await storage.getAirports();
    res.json(airports);
  });

  return httpServer;
}
