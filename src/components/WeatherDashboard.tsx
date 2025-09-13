import { useState, useEffect } from "react";
import { MapPin, Calendar } from "lucide-react";
import CurrentWeatherCard from "./CurrentWeatherCard";
import WeatherDetails from "./WeatherDetails";
import WeatherForecast from "./WeatherForecast";
import { WeatherData, WeatherCondition } from "../types/weather";

const WeatherDashboard = () => {
  const [weatherData, setWeatherData] = useState<WeatherData>({
    location: "São Paulo, Brasil",
    temperature: 24,
    condition: "sunny" as WeatherCondition,
    description: "Ensolarado",
    humidity: 65,
    windSpeed: 12,
    pressure: 1013,
    uvIndex: 6,
    visibility: 10,
    feelsLike: 27,
  });

  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleString("pt-BR", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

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

  return (
    <div
      className={`min-h-screen ${getBackgroundClass(
        weatherData.condition
      )} transition-smooth`}
    >
      <header className="glass-card rounded-none border-x-0 border-t-0 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            <h1 className="text-xl font-semibold text-foreground">
              {weatherData.location}
            </h1>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span className="text-sm capitalize">{currentTime}</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <CurrentWeatherCard weather={weatherData} />
          </div>

          <div className="space-y-6">
            <WeatherDetails weather={weatherData} />
          </div>
        </div>

        <div className="mt-8">
          <WeatherForecast />
        </div>
      </main>
    </div>
  );
};

export default WeatherDashboard;
