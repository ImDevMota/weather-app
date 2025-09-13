import WeatherIcon from './WeatherIcon';
import { WeatherCondition } from '../types/weather';

interface ForecastDay {
  day: string;
  condition: WeatherCondition;
  high: number;
  low: number;
}

const WeatherForecast = () => {
  const forecastData: ForecastDay[] = [
    { day: 'Hoje', condition: 'sunny', high: 24, low: 18 },
    { day: 'Amanhã', condition: 'cloudy', high: 22, low: 16 },
    { day: 'Quarta', condition: 'rainy', high: 19, low: 14 },
    { day: 'Quinta', condition: 'stormy', high: 17, low: 12 },
    { day: 'Sexta', condition: 'sunny', high: 25, low: 19 },
    { day: 'Sábado', condition: 'cloudy', high: 23, low: 17 },
    { day: 'Domingo', condition: 'sunny', high: 26, low: 20 },
  ];

  return (
    <div className="glass-card p-6 rounded-3xl">
      <h3 className="text-xl font-bold text-foreground mb-6">Previsão de 7 Dias</h3>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
        {forecastData.map((day, index) => (
          <div 
            key={index}
            className="text-center p-4 rounded-2xl bg-card/30 transition-smooth hover:bg-card/50 hover:scale-105"
          >
            <p className="text-sm font-medium text-muted-foreground mb-3">
              {day.day}
            </p>
            
            <div className="flex justify-center mb-4">
              <WeatherIcon 
                condition={day.condition} 
                className="h-10 w-10" 
              />
            </div>
            
            <div className="space-y-1">
              <p className="text-lg font-bold text-foreground">{day.high}°</p>
              <p className="text-sm text-muted-foreground">{day.low}°</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherForecast;