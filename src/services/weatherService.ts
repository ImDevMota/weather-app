import axios from "axios";
import { WeatherCondition } from "../types/weather";

const BASE_URL = "https://api.open-meteo.com/v1";

export interface OpenMeteoResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    weather_code: number;
    pressure_msl: number;
    apparent_temperature: number;
  };
  daily: {
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weather_code: number[];
    time: string[];
    uv_index_max: number[];
  };
  current_units: {
    temperature_2m: string;
    wind_speed_10m: string;
    pressure_msl: string;
  };
}

export interface LocationData {
  latitude: number;
  longitude: number;
  city: string;
  country: string;
}

const mapWeatherCode = (code: number): WeatherCondition => {
  if (code === 0) return "sunny";
  if (code >= 1 && code <= 3) return "cloudy";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rainy";
  if (code >= 95 && code <= 99) return "stormy";
  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return "snowy";
  return "cloudy";
};

const getWeatherDescription = (code: number): string => {
  const descriptions: { [key: number]: string } = {
    0: "Céu Limpo",
    1: "Principalmente Limpo",
    2: "Parcialmente Nublado",
    3: "Nublado",
    45: "Neblina",
    48: "Geada",
    51: "Garoa Leve",
    53: "Garoa Moderada",
    55: "Garoa Intensa",
    56: "Garoa Congelante Leve",
    57: "Garoa Congelante Intensa",
    61: "Chuva Leve",
    63: "Chuva Moderada",
    65: "Chuva Intensa",
    66: "Chuva Congelante Leve",
    67: "Chuva Congelante Intensa",
    71: "Neve Leve",
    73: "Neve Moderada",
    75: "Neve Intensa",
    77: "Granizo",
    80: "Pancadas de Chuva Leve",
    81: "Pancadas de Chuva Moderada",
    82: "Pancadas de Chuva Intensa",
    85: "Pancadas de Neve Leve",
    86: "Pancadas de Neve Intensa",
    95: "Tempestade",
    96: "Tempestade com Granizo Leve",
    99: "Tempestade com Granizo Intenso",
  };

  return descriptions[code] || "Condição Desconhecida";
};

export const weatherService = {
  async getCurrentWeather(lat: number, lon: number): Promise<any> {
    try {
      const response = await axios.get<OpenMeteoResponse>(
        `${BASE_URL}/forecast`,
        {
          params: {
            latitude: lat,
            longitude: lon,
            current: [
              "temperature_2m",
              "relative_humidity_2m",
              "wind_speed_10m",
              "weather_code",
              "pressure_msl",
              "apparent_temperature",
            ].join(","),
            daily: [
              "temperature_2m_max",
              "temperature_2m_min",
              "weather_code",
              "uv_index_max",
            ].join(","),
            timezone: "auto",
            forecast_days: 7,
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error("Erro ao buscar dados do clima:", error);
      throw new Error("Falha ao carregar dados meteorológicos");
    }
  },

  async getLocationName(lat: number, lon: number): Promise<string> {
    try {
      const response = await axios.get(
        "https://geocoding-api.open-meteo.com/v1/search",
        {
          params: {
            latitude: lat,
            longitude: lon,
            count: 1,
            language: "pt",
            format: "json",
          },
        }
      );

      if (response.data.results && response.data.results.length > 0) {
        const result = response.data.results[0];
        return `${result.name}, ${result.country}`;
      }

      return `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;
    } catch (error) {
      console.error("Erro ao buscar nome da localização:", error);
      return `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;
    }
  },

  async searchLocation(query: string): Promise<LocationData[]> {
    try {
      const response = await axios.get(
        "https://geocoding-api.open-meteo.com/v1/search",
        {
          params: {
            name: query,
            count: 5,
            language: "pt",
            format: "json",
          },
        }
      );

      if (response.data.results) {
        return response.data.results.map((result: any) => ({
          latitude: result.latitude,
          longitude: result.longitude,
          city: result.name,
          country: result.country,
        }));
      }

      return [];
    } catch (error) {
      console.error("Erro ao buscar localizações:", error);
      return [];
    }
  },

  processWeatherData(data: OpenMeteoResponse, locationName: string) {
    const current = data.current;
    const daily = data.daily;

    return {
      location: locationName,
      temperature: Math.round(current.temperature_2m),
      condition: mapWeatherCode(current.weather_code),
      description: getWeatherDescription(current.weather_code),
      humidity: current.relative_humidity_2m,
      windSpeed: Math.round(current.wind_speed_10m),
      pressure: Math.round(current.pressure_msl),
      uvIndex: daily.uv_index_max[0] || 0,
      visibility: 10,
      feelsLike: Math.round(current.apparent_temperature),
      forecast: daily.time.slice(0, 7).map((date, index) => ({
        date: new Date(date),
        day: new Date(date)
          .toLocaleDateString("pt-BR", { weekday: "short" })
          .toUpperCase(),
        condition: mapWeatherCode(daily.weather_code[index]),
        high: Math.round(daily.temperature_2m_max[index]),
        low: Math.round(daily.temperature_2m_min[index]),
      })),
    };
  },

  async getUserLocation(): Promise<{ lat: number; lon: number } | null> {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve(null);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Erro ao obter localização:", error);
          resolve(null);
        },
        {
          timeout: 10000,
          enableHighAccuracy: true,
        }
      );
    });
  },
};

export { mapWeatherCode, getWeatherDescription };
