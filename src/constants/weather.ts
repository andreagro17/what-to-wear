import type { ImageSourcePropType } from "react-native";

export type WeatherCondition = {
  readonly label: string;
  readonly image: ImageSourcePropType;
};

const WEATHER_IMAGES = {
  clear: require("../../assets/weather/sol.png"),
  cloudy: require("../../assets/weather/nublado.png"),
  rain: require("../../assets/weather/lluvia.png"),
} as const;

const CONDITIONS = {
  clear: { label: "Despejado", image: WEATHER_IMAGES.clear },
  cloudy: { label: "Nublado", image: WEATHER_IMAGES.cloudy },
  fog: { label: "Niebla", image: WEATHER_IMAGES.cloudy },
  drizzle: { label: "Llovizna", image: WEATHER_IMAGES.rain },
  rain: { label: "Lluvia", image: WEATHER_IMAGES.rain },
  snow: { label: "Nieve", image: WEATHER_IMAGES.cloudy },
  storm: { label: "Tormenta", image: WEATHER_IMAGES.rain },
  unknown: { label: "Desconocido", image: WEATHER_IMAGES.cloudy },
} as const satisfies Record<string, WeatherCondition>;

/** Maps the WMO code using the same ranges as the original screen logic. */
export function getWeatherCondition(code: number): WeatherCondition {
  if (code === 0) {
    return CONDITIONS.clear;
  }
  if (code <= 3) {
    return CONDITIONS.cloudy;
  }
  if (code === 45 || code === 48) {
    return CONDITIONS.fog;
  }
  if (code >= 51 && code <= 57) {
    return CONDITIONS.drizzle;
  }
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return CONDITIONS.rain;
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return CONDITIONS.snow;
  }
  if (code >= 95 && code <= 99) {
    return CONDITIONS.storm;
  }

  return CONDITIONS.unknown;
}
