import { useState, useEffect } from "react";
import { MapPin, Cpu, Zap, Loader2, AlertCircle } from "lucide-react";
import FloatingWeatherCard from "./FloatingWeatherCard";
import CircularForecast from "./CircularForecast";
import NeonWeatherStats from "./NeonWeatherStats";
import ParticleBackground from "./ParticleBackground";
import LocationSearch from "./LocationSearch";
import { WeatherData, WeatherCondition } from "../types/weather";
import { weatherService } from "../services/weatherService";

const FuturisticWeatherApp = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    loadInitialWeatherData();
  }, []);

  const loadInitialWeatherData = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const userLocation = await weatherService.getUserLocation();

      if (userLocation) {
        await loadWeatherData(userLocation.lat, userLocation.lon);
      } else {
        await loadWeatherData(-23.5505, -46.6333, "São Paulo, Brasil");
      }
    } catch (error) {
      console.error("Erro ao carregar dados iniciais:", error);
      setError("Não foi possível carregar os dados meteorológicos");
      setIsLoading(false);
    }
  };

  const loadWeatherData = async (
    lat: number,
    lon: number,
    locationName?: string
  ) => {
    setIsLoading(true);
    setError(null);

    try {
      const [apiData, resolvedLocationName] = await Promise.all([
        weatherService.getCurrentWeather(lat, lon),
        locationName || weatherService.getLocationName(lat, lon),
      ]);

      const processedData = weatherService.processWeatherData(
        apiData,
        resolvedLocationName
      );
      setWeatherData(processedData);
    } catch (error) {
      console.error("Erro ao carregar dados do clima:", error);
      setError("Falha ao carregar dados meteorológicos");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLocationSelect = (lat: number, lon: number, name: string) => {
    loadWeatherData(lat, lon, name);
  };

  const getBackgroundClass = (condition: WeatherCondition) => {
    const backgrounds = {
      sunny: "weather-bg-sunny",
      cloudy: "weather-bg-cloudy",
      rainy: "weather-bg-rainy",
      stormy: "weather-bg-stormy",
      snowy: "weather-bg-snowy",
    };
    return backgrounds[condition] || "weather-bg-sunny";
  };

  if (isLoading && !weatherData) {
    return (
      <div className="min-h-screen weather-bg-sunny particles-bg flex items-center justify-center">
        <div className="card-3d rounded-3xl p-8 text-center">
          <Loader2 className="h-16 w-16 text-primary neon-glow animate-spin mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Carregando Sistema Climático
          </h2>
          <p className="text-muted-foreground font-mono">
            Sincronizando dados meteorológicos...
          </p>
        </div>
      </div>
    );
  }

  if (error && !weatherData) {
    return (
      <div className="min-h-screen weather-bg-cloudy particles-bg flex items-center justify-center">
        <div className="card-3d rounded-3xl p-8 text-center max-w-md">
          <AlertCircle className="h-16 w-16 text-red-400 neon-glow mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Sistema Indisponível
          </h2>
          <p className="text-muted-foreground mb-4">{error}</p>
          <button
            onClick={loadInitialWeatherData}
            className="px-6 py-2 bg-primary/20 border border-primary/30 rounded-xl text-primary hover:bg-primary/30 transition-smooth font-mono"
          >
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  if (!weatherData) return null;

  return (
    <div
      className={`min-h-screen particles-bg ${getBackgroundClass(
        weatherData.condition
      )} relative`}
    >
      <ParticleBackground condition={weatherData.condition} />

      <header className="relative z-10 p-6">
        <div className="card-3d rounded-3xl p-6 mx-auto max-w-6xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/20 border border-primary/30">
                <Cpu className="h-8 w-8 text-primary neon-glow" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="h-5 w-5 text-accent neon-glow" />
                  <h1 className="text-2xl font-bold text-foreground">
                    {weatherData.location}
                  </h1>
                </div>
                <p className="text-muted-foreground font-mono text-sm">
                  Sistema Ativo • {currentTime}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-accent neon-glow" />
              <span className="text-accent font-mono font-bold">ONLINE</span>
            </div>
          </div>

          <LocationSearch
            onLocationSelect={handleLocationSelect}
            isLoading={isLoading}
          />
        </div>
      </header>

      {isLoading && weatherData && (
        <div className="fixed inset-0 bg-background/20 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="card-3d rounded-2xl p-6 text-center">
            <Loader2 className="h-8 w-8 text-primary neon-glow animate-spin mx-auto mb-2" />
            <p className="text-foreground font-mono">Atualizando...</p>
          </div>
        </div>
      )}

      <main className="relative z-10 container mx-auto px-6 py-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:grid-rows-6">
          <div className="lg:col-span-6 lg:row-span-4 lg:row-start-1">
            <FloatingWeatherCard weather={weatherData} />
          </div>

          <div className="lg:col-span-6 lg:row-span-3 lg:row-start-1">
            <CircularForecast forecast={weatherData.forecast || []} />
          </div>

          <div className="lg:col-span-6 lg:row-span-3 lg:row-start-4">
            <NeonWeatherStats weather={weatherData} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default FuturisticWeatherApp;
