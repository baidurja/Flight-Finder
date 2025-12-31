import { useState } from "react";
import { SearchForm } from "@/components/SearchForm";
import { FlightCard } from "@/components/FlightCard";
import { useFlightSearch, SearchParams } from "@/hooks/use-flights";
import { Plane, Map, ShieldCheck, CreditCard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);
  const { data: flights, isLoading, error } = useFlightSearch(searchParams);

  const handleSearch = (params: SearchParams) => {
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Hero Section */}
      <div className="relative bg-foreground h-[500px] overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/0 via-foreground/20 to-foreground/90"></div>
        
        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-tight">
              Discover your next <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-white">adventure</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto font-light">
              Find the best flight deals to destinations all around the world. Transparent pricing, no hidden fees.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Search Form Container */}
      <SearchForm onSearch={handleSearch} isLoading={isLoading} />

      {/* Main Content Area */}
      <main className="flex-1 container mx-auto px-4 py-16 space-y-20">
        
        {/* Search Results */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20 space-y-4"
              >
                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p className="text-muted-foreground font-medium animate-pulse">Searching best flights...</p>
              </motion.div>
            ) : error ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 bg-white rounded-3xl border border-dashed border-border"
              >
                <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plane className="w-8 h-8 transform rotate-90" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">No flights found</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  {(error as Error).message || "Try adjusting your search filters or dates."}
                </p>
              </motion.div>
            ) : searchParams && flights ? (
              <div className="space-y-6 max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold font-display">
                    Flights from {searchParams.origin} to {searchParams.destination}
                  </h2>
                  <span className="text-sm font-medium px-4 py-1.5 bg-blue-50 text-primary rounded-full">
                    {flights.length} results found
                  </span>
                </div>
                {flights.length > 0 ? (
                  (() => {
                    const grouped = new Map<string, { outbound: Flight; return?: Flight }>();
                    flights.forEach(flight => {
                      const key = flight.offerKey || flight.id.toString();
                      if (!flight.isReturn) {
                        grouped.set(key, { outbound: flight });
                      } else {
                        const existing = grouped.get(key) || { outbound: flights[0] };
                        existing.return = flight;
                        grouped.set(key, existing);
                      }
                    });
                    
                    return Array.from(grouped.values()).map((pair, idx) => (
                      <FlightCard 
                        key={`${pair.outbound.id}-${pair.return?.id || 'out'}`} 
                        flight={pair.outbound} 
                        returnFlight={pair.return}
                        index={idx} 
                      />
                    ));
                  })()
                ) : (
                   <div className="text-center py-12 bg-white rounded-2xl border border-border">
                     <p className="text-muted-foreground">No flights match your criteria.</p>
                   </div>
                )}
              </div>
            ) : (
              /* Empty State / Features Section when no search active */
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
              >
                <FeatureCard 
                  icon={<Map className="w-6 h-6 text-white" />}
                  title="Explore Everywhere"
                  description="Search flexible destinations to find the best deals for your budget."
                />
                <FeatureCard 
                  icon={<ShieldCheck className="w-6 h-6 text-white" />}
                  title="Secure Booking"
                  description="We prioritize your security with bank-level encryption for all transactions."
                />
                <FeatureCard 
                  icon={<CreditCard className="w-6 h-6 text-white" />}
                  title="No Hidden Fees"
                  description="What you see is what you pay. We believe in transparent pricing."
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-border py-12 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4 text-primary font-display font-bold text-xl">
            <Plane className="w-6 h-6" />
            <span>SkyScanner Lite</span>
          </div>
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} SkyScanner Lite. All rights reserved. <br />
            Designed for seamless travel experiences.
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 rounded-3xl bg-white border border-border shadow-sm hover:shadow-lg transition-all duration-300 group">
      <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-primary/25">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 font-display text-foreground">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}
