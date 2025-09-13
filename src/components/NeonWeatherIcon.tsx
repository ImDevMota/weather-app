import { Sun, Cloud, CloudRain, Zap, CloudSnow, LucideIcon } from 'lucide-react';
import { WeatherCondition } from '../types/weather';

interface NeonWeatherIconProps {
  condition: WeatherCondition;
  className?: string;
}

const NeonWeatherIcon = ({ condition, className = "h-8 w-8" }: NeonWeatherIconProps) => {
  const iconMap: Record<WeatherCondition, { icon: LucideIcon; color: string; glow: string }> = {
    sunny: { 
      icon: Sun, 
      color: 'hsl(50, 100%, 60%)', 
      glow: '0 0 30px hsl(50, 100%, 60%)' 
    },
    cloudy: { 
      icon: Cloud, 
      color: 'hsl(220, 60%, 70%)', 
      glow: '0 0 30px hsl(220, 60%, 70%)' 
    },
    rainy: { 
      icon: CloudRain, 
      color: 'hsl(200, 80%, 60%)', 
      glow: '0 0 30px hsl(200, 80%, 60%)' 
    },
    stormy: { 
      icon: Zap, 
      color: 'hsl(280, 80%, 65%)', 
      glow: '0 0 30px hsl(280, 80%, 65%)' 
    },
    snowy: { 
      icon: CloudSnow, 
      color: 'hsl(200, 50%, 80%)', 
      glow: '0 0 30px hsl(200, 50%, 80%)' 
    },
  };

  const { icon: IconComponent, color, glow } = iconMap[condition];

  return (
    <IconComponent 
      className={`${className} transition-glow hover:scale-110`} 
      style={{
        color,
        filter: `drop-shadow(${glow})`,
      }}
    />
  );
};

export default NeonWeatherIcon;