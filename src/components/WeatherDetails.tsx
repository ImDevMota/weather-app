import { Droplets, Wind, Gauge, Sun } from 'lucide-react';
import { WeatherData } from '../types/weather';

interface WeatherDetailsProps {
  weather: WeatherData;
}

const WeatherDetails = ({ weather }: WeatherDetailsProps) => {
  const details = [
    {
      icon: Droplets,
      label: 'Umidade',
      value: `${weather.humidity}%`,
      color: 'text-blue-500',
    },
    {
      icon: Wind,
      label: 'Vento',
      value: `${weather.windSpeed} km/h`,
      color: 'text-green-500',
    },
    {
      icon: Gauge,
      label: 'Pressão',
      value: `${weather.pressure} hPa`,
      color: 'text-purple-500',
    },
    {
      icon: Sun,
      label: 'Índice UV',
      value: weather.uvIndex.toString(),
      color: 'text-orange-500',
    },
  ];

  return (
    <div className="glass-card p-6 rounded-3xl">
      <h3 className="text-xl font-bold text-foreground mb-6">Detalhes do Clima</h3>
      
      <div className="space-y-4">
        {details.map((detail, index) => {
          const IconComponent = detail.icon;
          return (
            <div 
              key={index} 
              className="flex items-center justify-between p-4 rounded-2xl bg-card/30 transition-smooth hover:bg-card/50"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-background/20 ${detail.color}`}>
                  <IconComponent className="h-5 w-5" />
                </div>
                <span className="text-foreground font-medium">{detail.label}</span>
              </div>
              <span className="text-foreground font-bold">{detail.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeatherDetails;