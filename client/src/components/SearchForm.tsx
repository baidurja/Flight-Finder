import { useState } from "react";
import { Search, MapPin, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useAirports } from "@/hooks/use-flights";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";

interface SearchFormProps {
  onSearch: (params: { origin: string; destination: string; date: string; travellers: string }) => void;
  isLoading?: boolean;
}

export function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [travellers, setTravellers] = useState("1");
  const { data: airports = [] } = useAirports();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (origin && destination && date) {
      onSearch({
        origin,
        destination,
        date: date.toISOString(),
        travellers
      });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto -mt-24 relative z-10 px-4">
      <div className="glass-card p-6 md:p-8 rounded-3xl shadow-2xl shadow-blue-900/10">
        <form onSubmit={handleSearch} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Origin Input */}
            <div className="relative group">
              <label className="text-xs font-semibold text-muted-foreground ml-1 mb-1.5 block uppercase tracking-wider">From</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input
                  type="text"
                  list="airports-list"
                  placeholder="Origin City"
                  className="input-field pl-12"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Destination Input */}
            <div className="relative group">
              <label className="text-xs font-semibold text-muted-foreground ml-1 mb-1.5 block uppercase tracking-wider">To</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input
                  type="text"
                  list="airports-list"
                  placeholder="Destination City"
                  className="input-field pl-12"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Date Selection */}
            <div className="relative group">
              <label className="text-xs font-semibold text-muted-foreground ml-1 mb-1.5 block uppercase tracking-wider">Departure</label>
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className={cn(
                      "input-field pl-12 text-left flex items-center",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    {date ? format(date, "MMM dd, yyyy") : "Select Date"}
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComponent
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(date) => date < new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Travellers */}
            <div className="relative group">
              <label className="text-xs font-semibold text-muted-foreground ml-1 mb-1.5 block uppercase tracking-wider">Travellers</label>
              <div className="relative">
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <select
                  className="input-field pl-12 appearance-none cursor-pointer"
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                >
                  {[1, 2, 3, 4, 5, 6].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Traveller' : 'Travellers'}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <datalist id="airports-list">
            {airports.map((airport) => (
              <option key={airport} value={airport} />
            ))}
          </datalist>

          <div className="flex justify-end pt-2">
            <Button 
              type="submit" 
              disabled={isLoading}
              className="w-full md:w-auto px-8 py-6 text-lg rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30"
            >
              {isLoading ? (
                "Searching..."
              ) : (
                <>
                  <Search className="w-5 h-5 mr-2" />
                  Search Flights
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
