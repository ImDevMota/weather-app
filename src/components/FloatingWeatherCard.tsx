import { Activity, Thermometer } from "lucide-react";
import { WeatherData } from "../types/weather";
import NeonWeatherIcon from "./NeonWeatherIcon";

interface FloatingWeatherCardProps {
  weather: WeatherData;
}

const FloatingWeatherCard = ({ weather }: FloatingWeatherCardProps) => {
  return (
    <div className="card-3d card-hover rounded-3xl p-8 h-full">
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Activity className="h-6 w-6 text-accent neon-glow" />
            <h2 className="text-2xl font-bold text-foreground">
              Status Climático
            </h2>
          </div>
          <div className="px-4 py-2 rounded-xl bg-accent/20 border border-accent/30">
            <span className="text-accent font-mono text-sm font-bold">
              ATIVO
            </span>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="mb-6">
              <NeonWeatherIcon
                condition={weather.condition}
                className="h-32 w-32 mx-auto"
              />
            </div>

            <div className="mb-4">
              <div className="flex items-end justify-center gap-2">
                <span className="text-8xl font-mono font-bold text-foreground neon-glow">
                  {weather.temperature}
                </span>
                <span className="text-3xl text-primary mb-3 font-mono">°C</span>
              </div>
            </div>

            <div className="px-6 py-3 rounded-xl bg-primary/20 border border-primary/30 mb-6">
              <p className="text-primary font-mono text-lg font-semibold uppercase tracking-wider">
                {weather.description}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 pt-6 border-t border-border/30">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Thermometer className="h-5 w-5 text-accent neon-glow" />
              <span className="text-muted-foreground text-sm font-mono uppercase">
                Sensação
              </span>
            </div>
            <p className="text-2xl font-mono font-bold text-foreground">
              {weather.feelsLike}°C
            </p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
              <span className="text-muted-foreground text-sm font-mono uppercase">
                Visibilidade
              </span>
            </div>
            <p className="text-2xl font-mono font-bold text-foreground">
              {weather.visibility} km
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloatingWeatherCard;
