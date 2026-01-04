import { Flight } from "@shared/schema";
import { format } from "date-fns";
import { Plane, Clock, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

interface FlightCardProps {
  flight: Flight;
  index: number;
  returnFlight?: Flight;
}

export function FlightCard({ flight, index, returnFlight }: FlightCardProps) {
  const handleBooking = () => {
    const airlineName = flight.airline.toLowerCase();
    let url = "";
    if (airlineName.includes("delta")) url = "https://www.delta.com";
    else if (airlineName.includes("united")) url = "https://www.united.com";
    else if (airlineName.includes("american")) url = "https://www.aa.com";
    else if (airlineName.includes("lufthansa")) url = "https://www.lufthansa.com";
    else if (airlineName.includes("british")) url = "https://www.britishairways.com";
    else if (airlineName.includes("emirates")) url = "https://www.emirates.com";
    else if (airlineName.includes("air france")) url = "https://www.airfrance.com";
    else if (airlineName.includes("klm")) url = "https://www.klm.com";
    else if (airlineName.includes("qatar")) url = "https://www.qatarairways.com";
    else if (airlineName.includes("singapore")) url = "https://www.singaporeair.com";
    else if (airlineName.includes("cathay")) url = "https://www.cathaypacific.com";
    else if (airlineName.includes("ana")) url = "https://www.ana.co.jp";
    else if (airlineName.includes("jal")) url = "https://www.jal.co.jp";
    else if (airlineName.includes("turkish")) url = "https://www.turkishairlines.com";
    else if (airlineName.includes("air canada")) url = "https://www.aircanada.com";
    else if (airlineName.includes("tap air")) url = "https://www.flytap.com";
    else if (airlineName.includes("ryanair")) url = "https://www.ryanair.com";
    else if (airlineName.includes("easyjet")) url = "https://www.easyjet.com";
    else if (airlineName.includes("southwest")) url = "https://www.southwest.com";
    else if (airlineName.includes("jetblue")) url = "https://www.jetblue.com";
    else if (airlineName.includes("alaska")) url = "https://www.alaskaair.com";
    else if (airlineName.includes("finnair")) url = "https://www.finnair.com";
    else if (airlineName.includes("swiss")) url = "https://www.swiss.com";
    else if (airlineName.includes("iberia")) url = "https://www.iberia.com";
    else if (airlineName.includes("sas")) url = "https://www.flysas.com";
    else if (airlineName.includes("norwegian")) url = "https://www.norwegian.com";
    else if (airlineName.includes("vueling")) url = "https://www.vueling.com";
    else if (airlineName.includes("austrian")) url = "https://www.austrian.com";
    else if (airlineName.includes("brussels")) url = "https://www.brusselsairlines.com";
    else if (airlineName.includes("lot polish")) url = "https://www.lot.com";
    else if (airlineName.includes("aer lingus")) url = "https://www.aerlingus.com";
    else if (airlineName.includes("alitalia") || airlineName.includes("ita airways")) url = "https://www.ita-airways.com";
    else if (airlineName.includes("etihad")) url = "https://www.etihad.com";
    else if (airlineName.includes("thai airways")) url = "https://www.thaiairways.com";
    else if (airlineName.includes("vietnam airlines")) url = "https://www.vietnamairlines.com";
    else if (airlineName.includes("garuda indonesia")) url = "https://www.garuda-indonesia.com";
    else if (airlineName.includes("malaysia airlines")) url = "https://www.malaysiaairlines.com";
    else if (airlineName.includes("philippine airlines")) url = "https://www.philippineairlines.com";
    else if (airlineName.includes("asiana")) url = "https://www.flyasiana.com";
    else if (airlineName.includes("korean air")) url = "https://www.koreanair.com";
    else if (airlineName.includes("air china")) url = "https://www.airchina.com";
    else if (airlineName.includes("china eastern")) url = "https://www.ceair.com";
    else if (airlineName.includes("china southern")) url = "https://www.csair.com";
    else if (airlineName.includes("eva air")) url = "https://www.evaair.com";
    else if (airlineName.includes("china airlines")) url = "https://www.china-airlines.com";
    else if (airlineName.includes("qantas")) url = "https://www.qantas.com";
    else if (airlineName.includes("virgin atlantic")) url = "https://www.virginatlantic.com";
    else if (airlineName.includes("virgin australia")) url = "https://www.virginaustralia.com";
    else if (airlineName.includes("air new zealand")) url = "https://www.airnewzealand.com";
    else url = `https://www.google.com/search?q=${encodeURIComponent(flight.airline + " official website")}`;

    window.open(url, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group relative bg-white rounded-2xl p-6 shadow-sm border border-border/50 hover:shadow-xl hover:border-primary/20 transition-all duration-300"
    >
      <div className="flex flex-col gap-6">
        {/* Outbound Flight */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Airline Info */}
          <div className="flex items-center gap-4 min-w-[200px]">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <Plane className="w-6 h-6 transform -rotate-45" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-foreground">{flight.airline}</h3>
              <p className="text-sm text-muted-foreground font-medium">{flight.flightNumber}</p>
            </div>
          </div>

          {/* Flight Path & Time */}
          <div className="flex-1 flex items-center justify-center gap-6 text-center">
            <div className="text-left">
              <div className="text-2xl font-bold font-display text-foreground">
                {format(new Date(flight.departureTime), "HH:mm")}
              </div>
              <div className="text-sm font-medium text-muted-foreground">{flight.origin}</div>
            </div>

            <div className="flex flex-col items-center gap-1 w-full max-w-[120px]">
              <span className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {Math.floor(flight.duration / 60)}h {flight.duration % 60}m
              </span>
              <div className="w-full h-[2px] bg-border relative overflow-hidden rounded-full">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary to-transparent w-1/2 animate-[shimmer_2s_infinite]" />
              </div>
              <span className="text-xs text-primary font-medium">Direct</span>
            </div>

            <div className="text-right">
              <div className="text-2xl font-bold font-display text-foreground">
                {format(new Date(flight.arrivalTime), "HH:mm")}
              </div>
              <div className="text-sm font-medium text-muted-foreground">{flight.destination}</div>
            </div>
          </div>

          {/* Price & Action */}
          <div className="flex md:flex-col items-center md:items-end gap-4 md:gap-2 justify-between border-t md:border-t-0 md:border-l border-border/50 pt-4 md:pt-0 md:pl-6 min-w-[140px]">
            <div className="text-right">
              <span className="text-sm text-muted-foreground block mb-0.5">Total per person</span>
              <span className="text-3xl font-display font-bold text-primary">
                ${flight.price}
              </span>
            </div>
            <button 
              onClick={handleBooking}
              className="px-6 py-2.5 rounded-xl bg-foreground text-white font-semibold shadow-lg hover:bg-primary hover:shadow-primary/25 transition-all duration-200 text-sm"
              data-testid={`button-book-flight-${index}`}
            >
              Book Now
            </button>
          </div>
        </div>

        {/* Return Flight */}
        {returnFlight && (
          <div className="border-t pt-6">
            <div className="text-sm font-semibold text-muted-foreground mb-4">Return Flight</div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              {/* Airline Info */}
              <div className="flex items-center gap-4 min-w-[200px]">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Plane className="w-6 h-6 transform -rotate-45" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-foreground">{returnFlight.airline}</h3>
                  <p className="text-sm text-muted-foreground font-medium">{returnFlight.flightNumber}</p>
                </div>
              </div>

              {/* Flight Path & Time */}
              <div className="flex-1 flex items-center justify-center gap-6 text-center">
                <div className="text-left">
                  <div className="text-2xl font-bold font-display text-foreground">
                    {format(new Date(returnFlight.departureTime), "HH:mm")}
                  </div>
                  <div className="text-sm font-medium text-muted-foreground">{returnFlight.origin}</div>
                </div>

                <div className="flex flex-col items-center gap-1 w-full max-w-[120px]">
                  <span className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {Math.floor(returnFlight.duration / 60)}h {returnFlight.duration % 60}m
                  </span>
                  <div className="w-full h-[2px] bg-border relative overflow-hidden rounded-full">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary to-transparent w-1/2 animate-[shimmer_2s_infinite]" />
                  </div>
                  <span className="text-xs text-primary font-medium">Direct</span>
                </div>

                <div className="text-right">
                  <div className="text-2xl font-bold font-display text-foreground">
                    {format(new Date(returnFlight.arrivalTime), "HH:mm")}
                  </div>
                  <div className="text-sm font-medium text-muted-foreground">{returnFlight.destination}</div>
                </div>
              </div>

              {/* Price for round trip */}
              <div className="flex md:flex-col items-center md:items-end gap-4 md:gap-2 justify-between border-t md:border-t-0 md:border-l border-border/50 pt-4 md:pt-0 md:pl-6 min-w-[140px]">
                <div className="text-right">
                  <span className="text-sm text-muted-foreground block mb-0.5">Round-trip</span>
                  <span className="text-3xl font-display font-bold text-primary">
                    ${flight.price}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
