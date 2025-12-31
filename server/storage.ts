import { db } from "./db";
import { type Flight, type InsertFlight, type SearchFlightsRequest } from "@shared/schema";

export interface IStorage {
  searchFlights(params: SearchFlightsRequest): Promise<Flight[]>;
  getAirports(): Promise<string[]>;
}

export class MemStorage implements IStorage {
  // Mock data generator for MVP since we don't have real flight API
  async searchFlights(params: SearchFlightsRequest): Promise<Flight[]> {
    // Generate some mock flights based on the search criteria
    const airlines = ["SkyHigh Air", "Oceanic", "Global Connect", "BudgetFly"];
    const results: Flight[] = [];
    
    // Create deterministic "random" results based on input to simulate a search
    const basePrice = 100 + (params.origin.length + params.destination.length) * 10;
    
    for (let i = 0; i < 5; i++) {
      const duration = 60 + Math.floor(Math.random() * 300);
      const departure = new Date(params.date);
      departure.setHours(6 + i * 3, Math.floor(Math.random() * 60));
      
      const arrival = new Date(departure.getTime() + duration * 60000);
      
      results.push({
        id: i + 1,
        airline: airlines[i % airlines.length],
        flightNumber: `${airlines[i % airlines.length].substring(0, 2).toUpperCase()}${100 + i}`,
        origin: params.origin,
        destination: params.destination,
        departureTime: departure,
        arrivalTime: arrival,
        price: basePrice + Math.floor(Math.random() * 200),
        duration: duration,
      });
    }
    
    return results.sort((a, b) => a.price - b.price);
  }

  async getAirports(): Promise<string[]> {
    return [
      "New York (JFK)",
      "London (LHR)",
      "Paris (CDG)",
      "Tokyo (NRT)",
      "Dubai (DXB)",
      "Los Angeles (LAX)",
      "Singapore (SIN)",
      "Sydney (SYD)",
      "Frankfurt (FRA)",
      "Hong Kong (HKG)"
    ];
  }
}

export const storage = new MemStorage();
