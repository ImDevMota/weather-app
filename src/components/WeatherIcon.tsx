import { Sun, Cloud, CloudRain, Zap, CloudSnow, LucideIcon } from 'lucide-react';
import { WeatherCondition } from '../types/weather';

interface WeatherIconProps {
  condition: WeatherCondition;
  className?: string;
}

const WeatherIcon = ({ condition, className = "h-8 w-8" }: WeatherIconProps) => {
  const iconMap: Record<WeatherCondition, { icon: LucideIcon; color: string }> = {
    sunny: { icon: Sun, color: 'text-yellow-500' },
    cloudy: { icon: Cloud, color: 'text-gray-500' },
    rainy: { icon: CloudRain, color: 'text-blue-500' },
    stormy: { icon: Zap, color: 'text-purple-500' },
    snowy: { icon: CloudSnow, color: 'text-blue-200' },
  };

  const { icon: IconComponent, color } = iconMap[condition];

  return (
    <IconComponent 
      className={`${className} ${color} transition-smooth hover:scale-110`} 
    />
  );
};

export default WeatherIcon;