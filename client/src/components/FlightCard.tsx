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
            <button className="px-6 py-2.5 rounded-xl bg-foreground text-white font-semibold shadow-lg hover:bg-primary hover:shadow-primary/25 transition-all duration-200 text-sm">
              Select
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
