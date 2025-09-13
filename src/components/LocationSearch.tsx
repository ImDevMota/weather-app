import { useState } from "react";
import { Search, MapPin, Loader2 } from "lucide-react";
import { weatherService, LocationData } from "../services/weatherService";

interface LocationSearchProps {
  onLocationSelect: (lat: number, lon: number, name: string) => void;
  isLoading: boolean;
}

const LocationSearch = ({
  onLocationSelect,
  isLoading,
}: LocationSearchProps) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<LocationData[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = async (searchQuery: string) => {
    if (searchQuery.length < 2) {
      setResults([]);
      setShowResults(false);
      return;
    }

    setIsSearching(true);
    try {
      const locations = await weatherService.searchLocation(searchQuery);
      setResults(locations);
      setShowResults(true);
    } catch (error) {
      console.error("Erro na busca:", error);
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleLocationSelect = (location: LocationData) => {
    onLocationSelect(
      location.latitude,
      location.longitude,
      `${location.city}, ${location.country}`
    );
    setQuery(`${location.city}, ${location.country}`);
    setShowResults(false);
  };

  const handleCurrentLocation = async () => {
    const location = await weatherService.getUserLocation();
    if (location) {
      const locationName = await weatherService.getLocationName(
        location.lat,
        location.lon
      );
      onLocationSelect(location.lat, location.lon, locationName);
      setQuery(locationName);
    }
  };

  return (
    <div className="relative">
      <div className="card-3d rounded-2xl p-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  handleSearch(e.target.value);
                }}
                placeholder="Buscar cidade..."
                className="w-full pl-10 pr-4 py-2 bg-card/30 border border-border/30 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth"
                disabled={isLoading}
              />
              {isSearching && (
                <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-primary animate-spin" />
              )}
            </div>
          </div>

          <button
            onClick={handleCurrentLocation}
            disabled={isLoading}
            className="px-4 py-2 bg-primary/20 border border-primary/30 rounded-xl text-primary hover:bg-primary/30 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
            title="Usar localização atual"
          >
            <MapPin className="h-5 w-5" />
          </button>
        </div>

        {showResults && results.length > 0 && (
          <div className="absolute top-full left-0 right-0 z-50 mt-2">
            <div className="card-3d rounded-xl p-2 max-h-60 overflow-y-auto">
              {results.map((location, index) => (
                <button
                  key={index}
                  onClick={() => handleLocationSelect(location)}
                  className="w-full text-left p-3 rounded-lg hover:bg-card/50 transition-smooth"
                  disabled={isLoading}
                >
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-accent" />
                    <span className="text-foreground font-medium">
                      {location.city}, {location.country}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationSearch;
