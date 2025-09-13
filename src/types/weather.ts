export type WeatherCondition = 'sunny' | 'cloudy' | 'rainy' | 'stormy' | 'snowy';

export interface WeatherData {
  location: string;
  temperature: number;
  condition: WeatherCondition;
  description: string;
  humidity: number;
  windSpeed: number;
  pressure: number;
  uvIndex: number;
  visibility: number;
  feelsLike: number;
  forecast?: ForecastDay[];
}

export interface ForecastDay {
  date: Date;
  day: string;
  condition: WeatherCondition;
  high: number;
  low: number;
}