import fetch from 'node-fetch';

export interface AmadeusAccessToken {
  access_token: string;
  expires_in: number;
}

let cachedToken: { token: string; expiresAt: number } | null = null;

async function getAccessToken(): Promise<string> {
  // Return cached token if it's still valid
  if (cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.token;
  }

  const clientId = process.env.AMADEUS_CLIENT_ID;
  const clientSecret = process.env.AMADEUS_CLIENT_SECRET;
  const baseUrl = process.env.AMADEUS_BASE_URL || 'https://test.api.amadeus.com';

  if (!clientId || !clientSecret) {
    throw new Error('Amadeus API credentials are not configured');
  }

  const params = new URLSearchParams({
    grant_type: 'client_credentials',
    client_id: clientId,
    client_secret: clientSecret,
  });

  const response = await fetch(`${baseUrl}/v1/security/oauth2/token`, {
    method: 'POST',
    body: params,
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to get Amadeus access token: ${error}`);
  }

  const data = (await response.json()) as AmadeusAccessToken;
  cachedToken = {
    token: data.access_token,
    expiresAt: Date.now() + (data.expires_in - 60) * 1000, // Refresh 60s before expiry
  };

  return data.access_token;
}

export interface AmadeusFlightSearchParams {
  originLocationCode: string;
  destinationLocationCode: string;
  departureDate: string;
  returnDate?: string;
  adults: number;
  max?: number;
}

// Airline code to full name mapping
const AIRLINE_NAMES: Record<string, string> = {
  'AA': 'American Airlines',
  'AC': 'Air Canada',
  'AF': 'Air France',
  'AZ': 'Alitalia',
  'BA': 'British Airways',
  'B6': 'JetBlue Airways',
  'CA': 'Air China',
  'CI': 'China Airlines',
  'CX': 'Cathay Pacific',
  'DL': 'Delta Air Lines',
  'EK': 'Emirates',
  'ET': 'Ethiopian Airlines',
  'EY': 'Etihad Airways',
  'FI': 'Icelandair',
  'FX': 'Federal Express',
  'GA': 'Garuda Indonesia',
  'GF': 'Gulf Air',
  'HA': 'Hawaiian Airlines',
  'IB': 'Iberia',
  'JJ': 'LATAM Airlines',
  'JL': 'Japan Airlines',
  'KE': 'Korean Air',
  'KL': 'KLM Royal Dutch Airlines',
  'LH': 'Lufthansa',
  'LX': 'SWISS International Air Lines',
  'MH': 'Malaysia Airlines',
  'MU': 'China Eastern Airlines',
  'NZ': 'Air New Zealand',
  'PR': 'Philippine Airlines',
  'QF': 'Qantas Airways',
  'QR': 'Qatar Airways',
  'SG': 'SpiceJet',
  'SQ': 'Singapore Airlines',
  'SU': 'Aeroflot',
  'SV': 'Saudia',
  'SW': 'Southwest Airlines',
  'TP': 'TAP Air Portugal',
  'TW': 'Taiwan Taoyuan Airlines',
  'TZ': 'Air Transat',
  'UA': 'United Airlines',
  'UL': 'SriLankan Airlines',
  'US': 'US Airways',
  'VN': 'Vietnam Airlines',
  'ZH': 'China Southern Airlines',
};

export function getAirlineName(code: string): string {
  return AIRLINE_NAMES[code] || code;
}

export async function searchFlights(params: AmadeusFlightSearchParams) {
  const token = await getAccessToken();
  const baseUrl = process.env.AMADEUS_BASE_URL || 'https://test.api.amadeus.com';

  const queryParams = new URLSearchParams({
    originLocationCode: params.originLocationCode,
    destinationLocationCode: params.destinationLocationCode,
    departureDate: params.departureDate,
    adults: params.adults.toString(),
    max: (params.max || 10).toString(),
    currencyCode: 'USD',
  });

  // Add return date if provided (round trip)
  if (params.returnDate) {
    queryParams.append('returnDate', params.returnDate);
  }

  const response = await fetch(
    `${baseUrl}/v2/shopping/flight-offers?${queryParams}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    const error = await response.text();
    console.error('Amadeus API error:', error);
    throw new Error(`Failed to search flights: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

// Helper to extract airport code from city name
export function extractAirportCode(cityName: string): string {
  // Extract code from format like "New York (JFK)" -> "JFK"
  const match = cityName.match(/\(([A-Z]{3})\)/);
  return match ? match[1] : cityName;
}
