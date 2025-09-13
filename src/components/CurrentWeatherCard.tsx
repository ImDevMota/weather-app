import { Thermometer, Eye } from "lucide-react";
import { WeatherData } from "../types/weather";
import WeatherIcon from "./WeatherIcon";

interface CurrentWeatherCardProps {
  weather: WeatherData;
}

const CurrentWeatherCard = ({ weather }: CurrentWeatherCardProps) => {
  return (
    <div className="glass-card p-8 rounded-3xl transition-smooth hover:scale-[1.02]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Clima Atual
          </h2>
          <p className="text-muted-foreground capitalize">
            {weather.description}
          </p>
        </div>
        <WeatherIcon condition={weather.condition} className="h-16 w-16" />
      </div>

      <div className="flex items-end gap-4 mb-8">
        <div className="text-7xl font-bold font-temperature text-foreground">
          {weather.temperature}°
        </div>
        <div className="text-xl text-muted-foreground mb-2">C</div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="flex items-center gap-3">
          <Thermometer className="h-5 w-5 text-accent" />
          <div>
            <p className="text-sm text-muted-foreground">Sensação Térmica</p>
            <p className="text-lg font-semibold text-foreground">
              {weather.feelsLike}°C
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Eye className="h-5 w-5 text-accent" />
          <div>
            <p className="text-sm text-muted-foreground">Visibilidade</p>
            <p className="text-lg font-semibold text-foreground">
              {weather.visibility} km
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeatherCard;
