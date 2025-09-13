import { Droplets, Wind, Gauge, Sun, Eye, Thermometer } from 'lucide-react';
import { WeatherData } from '../types/weather';

interface NeonWeatherStatsProps {
  weather: WeatherData;
}

const NeonWeatherStats = ({ weather }: NeonWeatherStatsProps) => {
  const stats = [
    {
      icon: Droplets,
      label: 'Umidade',
      value: weather.humidity,
      unit: '%',
      color: 'text-blue-400',
      neonColor: 'hsl(200, 80%, 60%)',
    },
    {
      icon: Wind,
      label: 'Vento',
      value: weather.windSpeed,
      unit: 'km/h',
      color: 'text-green-400',
      neonColor: 'hsl(120, 80%, 60%)',
    },
    {
      icon: Gauge,
      label: 'Pressão',
      value: weather.pressure,
      unit: 'hPa',
      color: 'text-purple-400',
      neonColor: 'hsl(280, 80%, 65%)',
    },
    {
      icon: Sun,
      label: 'UV Index',
      value: weather.uvIndex,
      unit: '',
      color: 'text-orange-400',
      neonColor: 'hsl(30, 100%, 55%)',
    },
  ];

  return (
    <div className="card-3d card-hover rounded-3xl p-6 h-full">
      <div className="flex items-center gap-3 mb-6">
        <Eye className="h-6 w-6 text-accent neon-glow" />
        <h3 className="text-xl font-bold text-foreground">Análise Técnica</h3>
        <div className="ml-auto">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 h-full">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div 
              key={index} 
              className="card-3d rounded-2xl p-6 bg-card/30 border transition-glow hover:border-current group"
              style={{ 
                borderColor: stat.neonColor + '40',
                boxShadow: `0 0 20px ${stat.neonColor}20`
              }}
            >
              <div className="text-center">
                <div 
                  className="mx-auto mb-4 p-3 rounded-xl border"
                  style={{ 
                    backgroundColor: stat.neonColor + '20',
                    borderColor: stat.neonColor + '40'
                  }}
                >
                  <IconComponent 
                    className={`h-8 w-8 ${stat.color} neon-glow group-hover:scale-110 transition-smooth`} 
                  />
                </div>
                
                <div className="mb-2">
                  <span 
                    className="text-3xl font-mono font-bold"
                    style={{ color: stat.neonColor }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-lg text-muted-foreground font-mono ml-1">
                    {stat.unit}
                  </span>
                </div>
                
                <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NeonWeatherStats;