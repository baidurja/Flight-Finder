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

      // Handle return date for round trip
      let returnDateStr: string | undefined;
      if (params.tripType === 'round-trip' && params.returnDate) {
        let returnDate = new Date(params.returnDate);
        if (returnDate <= searchDate) {
          // Return date must be after departure date
          returnDate = new Date(searchDate);
          returnDate.setDate(returnDate.getDate() + 1);
        }
        returnDateStr = returnDate.toISOString().split('T')[0];
      }

      console.log(`Searching ${params.tripType} flights: ${originCode} -> ${destCode} on ${dateStr}${returnDateStr ? ` returning ${returnDateStr}` : ''}`);

      // Call Amadeus API
      const response = await searchFlights({
        originLocationCode: originCode,
        destinationLocationCode: destCode,
        departureDate: dateStr,
        returnDate: returnDateStr,
        adults: params.travellers,
        max: 10,
      });

      if (!response.data || response.data.length === 0) {
        console.log('No flights found for this route');
        return [];
      }

      // Transform Amadeus response to our Flight format
      const flights: Flight[] = [];

      response.data.forEach((offer: any, offerIndex: number) => {
        // Process outbound flights (first itinerary)
        offer.itineraries[0].segments.forEach((segment: any, segmentIndex: number) => {
          const departure = new Date(segment.departure.at);
          const arrival = new Date(segment.arrival.at);
          const durationMs = arrival.getTime() - departure.getTime();
          const duration = Math.round(durationMs / (1000 * 60));

          const airlineCode = segment.operating?.carrierCode || segment.carrierCode;
          const airlineName = getAirlineName(airlineCode);

          flights.push({
            id: flights.length + 1,
            airline: airlineName,
            flightNumber: `${airlineCode}${segment.number}`,
            origin: originCode,
            destination: destCode,
            departureTime: departure,
            arrivalTime: arrival,
            price: parseFloat(offer.price.total),
            duration: duration,
            isReturn: false,
            offerKey: `${offerIndex}-out-${segmentIndex}`,
          });
        });

        // Process return flights (second itinerary, if it exists)
        if (offer.itineraries[1]) {
          offer.itineraries[1].segments.forEach((segment: any, segmentIndex: number) => {
            const departure = new Date(segment.departure.at);
            const arrival = new Date(segment.arrival.at);
            const durationMs = arrival.getTime() - departure.getTime();
            const duration = Math.round(durationMs / (1000 * 60));

            const airlineCode = segment.operating?.carrierCode || segment.carrierCode;
            const airlineName = getAirlineName(airlineCode);

            flights.push({
              id: flights.length + 1,
              airline: airlineName,
              flightNumber: `${airlineCode}${segment.number}`,
              origin: destCode,
              destination: originCode,
              departureTime: departure,
              arrivalTime: arrival,
              price: 0, // Return flight price is included in outbound
              duration: duration,
              isReturn: true,
              offerKey: `${offerIndex}-return-${segmentIndex}`,
            });
          });
        }
      });

      console.log(`Found ${flights.length} flights`);
      // Sort by price (cheapest first), but keep return flights grouped with outbound
      return flights.sort((a, b) => {
        // If prices are the same, keep order (so return flights stay grouped)
        if (a.price === b.price) return 0;
        return a.price - b.price;
      });
    } catch (error) {
      console.error('Error searching flights:', error);
      throw error;
    }
  }

  async getAirports(): Promise<string[]> {
    return [
      "Abu Dhabi (AUH)",
      "Athens (ATH)",
      "Auckland (AKL)",
      "Baghdad (BGW)",
      "Bangalore (BLR)",
      "Bangkok (BKK)",
      "Barcelona (BCN)",
      "Beijing (PEI)",
      "Berlin (BER)",
      "Bogotá (BOG)",
      "Boston (BOS)",
      "Brasília (BSB)",
      "Buenos Aires (EZE)",
      "Cairo (CAI)",
      "Cancun (CUN)",
      "Cape Town (CPT)",
      "Cartagena (CTG)",
      "Chicago (ORD)",
      "Dallas (DFW)",
      "Delhi (DEL)",
      "Denver (DEN)",
      "Doha (DOH)",
      "Dublin (DUB)",
      "Dubai (DXB)",
      "Frankfurt (FRA)",
      "Geneva (GVA)",
      "Ho Chi Minh City (SGN)",
      "Hong Kong (HKG)",
      "Houston (IAH)",
      "Istanbul (IST)",
      "Jakarta (CGK)",
      "Johannesburg (JNB)",
      "Kuala Lumpur (KUL)",
      "Lima (LIM)",
      "Lisbon (LIS)",
      "London (LHR)",
      "Los Angeles (LAX)",
      "Madrid (MAD)",
      "Manila (MNL)",
      "Melbourne (MEL)",
      "Mexico City (MEX)",
      "Miami (MIA)",
      "Milan (MXP)",
      "Montego Bay (MBJ)",
      "Moscow (SVO)",
      "Mumbai (BOM)",
      "Munich (MUC)",
      "New York (JFK)",
      "Paris (CDG)",
      "Prague (PRG)",
      "Riyadh (RIH)",
      "Rio de Janeiro (SDU)",
      "Rome (FCO)",
      "San Francisco (SFO)",
      "Santiago (SCL)",
      "São Paulo (GIG)",
      "Seoul (ICN)",
      "Shanghai (PVG)",
      "Singapore (SIN)",
      "Stockholm (ARN)",
      "Sydney (SYD)",
      "Tel Aviv (TLV)",
      "Tokyo (NRT)",
      "Toronto (YYZ)",
      "Vancouver (YVR)",
      "Vienna (VIE)",
      "Zurich (ZRH)",
    ];
  }
}

export const storage = new DatabaseStorage();
