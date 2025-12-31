import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { Flight } from "@shared/schema";

// Type matching the Zod schema for search input
export interface SearchParams {
  origin: string;
  destination: string;
  date: string;
  returnDate?: string;
  tripType?: string;
  travellers?: string;
}

export function useFlightSearch(params: SearchParams | null) {
  return useQuery({
    queryKey: [api.flights.search.path, params],
    queryFn: async () => {
      if (!params) return []; // Don't fetch if no params
      
      const queryParams = new URLSearchParams({
        origin: params.origin,
        destination: params.destination,
        date: params.date,
        ...(params.returnDate ? { returnDate: params.returnDate } : {}),
        ...(params.tripType ? { tripType: params.tripType } : {}),
        ...(params.travellers ? { travellers: params.travellers } : {})
      });

      const res = await fetch(`${api.flights.search.path}?${queryParams.toString()}`, {
        credentials: "include"
      });

      if (!res.ok) {
        if (res.status === 400) {
           const errorData = await res.json();
           throw new Error(errorData.message || "Invalid search parameters");
        }
        throw new Error("Failed to fetch flights");
      }

      const data = await res.json();
      return api.flights.search.responses[200].parse(data);
    },
    enabled: !!params, // Only run query when params are provided
  });
}

export function useAirports() {
  return useQuery({
    queryKey: [api.flights.airports.path],
    queryFn: async () => {
      const res = await fetch(api.flights.airports.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch airports");
      return api.flights.airports.responses[200].parse(await res.json());
    }
  });
}
