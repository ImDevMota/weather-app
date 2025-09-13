import { Calendar, TrendingUp } from "lucide-react";
import NeonWeatherIcon from "./NeonWeatherIcon";
import { ForecastDay } from "../types/weather";

interface CircularForecastProps {
  forecast: ForecastDay[];
}

const CircularForecast = ({ forecast }: CircularForecastProps) => {
  const defaultForecast: ForecastDay[] = [
    { date: new Date(), day: "HOJ", condition: "sunny", high: 24, low: 18 },
    { date: new Date(), day: "AMN", condition: "cloudy", high: 22, low: 16 },
    { date: new Date(), day: "QUA", condition: "rainy", high: 19, low: 14 },
    { date: new Date(), day: "QUI", condition: "stormy", high: 17, low: 12 },
    { date: new Date(), day: "SEX", condition: "sunny", high: 25, low: 19 },
    { date: new Date(), day: "SAB", condition: "cloudy", high: 23, low: 17 },
    { date: new Date(), day: "DOM", condition: "sunny", high: 26, low: 20 },
  ];

  const forecastData = forecast.length > 0 ? forecast : defaultForecast;
  const currentTemp = forecastData[0]?.high || 24;

  return (
    <div className="card-3d card-hover rounded-3xl p-6 h-full">
      <div className="flex items-center gap-3 mb-6">
        <Calendar className="h-6 w-6 text-primary neon-glow" />
        <h3 className="text-xl font-bold text-foreground">Previsão Orbital</h3>
        <div className="ml-auto flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-accent" />
          <span className="text-accent font-mono text-sm">7D</span>
        </div>
      </div>

      <div className="relative flex items-center justify-center h-80">
        <div className="absolute w-32 h-32 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-primary">
              {currentTemp}°
            </div>
            <div className="text-xs text-muted-foreground font-mono">ATUAL</div>
          </div>
        </div>

        <div className="relative w-80 h-80">
          {forecastData.map((day, index) => {
            const angle = index * 51.4;
            const radius = 140;
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;

            return (
              <div
                key={index}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-smooth hover:scale-110"
                style={{
                  left: `50%`,
                  top: `50%`,
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                }}
              >
                <div className="card-3d rounded-2xl p-4 bg-card/60 border border-accent/20 text-center min-w-[80px]">
                  <p className="text-xs font-mono text-muted-foreground mb-2 uppercase tracking-wider">
                    {day.day}
                  </p>

                  <div className="flex justify-center mb-2">
                    <NeonWeatherIcon
                      condition={day.condition}
                      className="h-8 w-8"
                    />
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm font-mono font-bold text-foreground">
                      {day.high}°
                    </p>
                    <p className="text-xs font-mono text-muted-foreground">
                      {day.low}°
                    </p>
                  </div>

                  <div
                    className="absolute w-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
                    style={{
                      height: `${radius - 64}px`,
                      left: "50%",
                      top: "100%",
                      transform: `translateX(-50%) rotate(${angle + 180}deg)`,
                      transformOrigin: "top",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="absolute w-80 h-80 rounded-full border border-accent/20 animate-pulse" />
      </div>
    </div>
  );
};

export default CircularForecast;
