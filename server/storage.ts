import { type Flight, type SearchFlightsRequest } from "@shared/schema";
import { searchFlights, extractAirportCode, getAirlineName } from "./amadeus";

export interface IStorage {
  searchFlights(params: SearchFlightsRequest): Promise<Flight[]>;
  getAirports(): Promise<string[]>;
}

export class DatabaseStorage implements IStorage {
  async searchFlights(params: SearchFlightsRequest): Promise<Flight[]> {
    try {
      // Extract airport codes from city names
      const originCode = extractAirportCode(params.origin);
      const destCode = extractAirportCode(params.destination);

      // Ensure date is in the future (Amadeus requires this)
      let searchDate = new Date(params.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (searchDate <= today) {
        // If date is in the past, use tomorrow
        searchDate = new Date(today);
        searchDate.setDate(searchDate.getDate() + 1);
      }

      // Format date as YYYY-MM-DD
      const dateStr = searchDate
        .toISOString()
        .split('T')[0];

      console.log(`Searching flights: ${originCode} -> ${destCode} on ${dateStr}`);

      // Call Amadeus API
      const response = await searchFlights({
        originLocationCode: originCode,
        destinationLocationCode: destCode,
        departureDate: dateStr,
        adults: params.travellers,
        max: 10,
      });

      if (!response.data || response.data.length === 0) {
        console.log('No flights found for this route');
        return [];
      }

      // Transform Amadeus response to our Flight format
      const flights: Flight[] = response.data.map((offer: any, index: number) => {
        const firstSegment = offer.itineraries[0].segments[0];
        const lastSegment = offer.itineraries[0].segments[offer.itineraries[0].segments.length - 1];

        const departure = new Date(firstSegment.departure.at);
        const arrival = new Date(lastSegment.arrival.at);
        const durationMs = arrival.getTime() - departure.getTime();
        const duration = Math.round(durationMs / (1000 * 60)); // Convert to minutes

        // Get the airline code and convert to full name
        const airlineCode = firstSegment.operating?.carrierCode || offer.validatingAirlineCodes[0];
        const airlineName = getAirlineName(airlineCode);

        return {
          id: index + 1,
          airline: airlineName,
          flightNumber: `${airlineCode}${firstSegment.number}`,
          origin: originCode,
          destination: destCode,
          departureTime: departure,
          arrivalTime: arrival,
          price: parseFloat(offer.price.total),
          duration: duration,
        };
      });

      console.log(`Found ${flights.length} flights`);
      // Sort by price (cheapest first)
      return flights.sort((a, b) => a.price - b.price);
    } catch (error) {
      console.error('Error searching flights:', error);
      throw error;
    }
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
      "Hong Kong (HKG)",
      "Madrid (MAD)",
      "Amsterdam (AMS)",
      "Berlin (BER)",
      "Istanbul (IST)",
      "Bangkok (BKK)",
      "Mumbai (BOM)",
      "Delhi (DEL)",
      "São Paulo (GIG)",
      "Toronto (YYZ)",
      "Mexico City (MEX)",
    ];
  }
}

export const storage = new DatabaseStorage();
