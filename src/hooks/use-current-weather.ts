import * as Location from "expo-location";
import { useEffect, useState } from "react";

import {
    fetchCurrentWeather,
    type CurrentWeather,
} from "@/services/weather-api";

export type CurrentWeatherState =
  | { status: "loading" }
  | { status: "ready"; data: CurrentWeather }
  | { status: "error"; message: string };

// Two decimals (~1 km) are enough for weather and avoid sending exact coordinates.
function roundCoordinate(value: number): number {
  return Math.round(value * 100) / 100;
}

// Weather changes slowly, so a 30-minute-old position is good enough.
const LAST_POSITION_MAX_AGE_MS = 30 * 60 * 1000;

export function useCurrentWeather(): CurrentWeatherState {
  const [weather, setWeather] = useState<CurrentWeatherState>({
    status: "loading",
  });

  useEffect(() => {
    let isActive = true;
    const controller = new AbortController();

    async function loadWeather(): Promise<void> {
      try {
        let { granted } = await Location.getForegroundPermissionsAsync();
        if (!granted) {
          ({ granted } = await Location.requestForegroundPermissionsAsync());
        }
        if (!granted) {
          if (isActive) {
            setWeather({
              status: "error",
              message:
                "Permite el acceso a tu ubicación para consultar el clima local.",
            });
          }
          return;
        }

        const position =
          (await Location.getLastKnownPositionAsync({ maxAge: LAST_POSITION_MAX_AGE_MS })) ??
          (await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Low }));
        const data = await fetchCurrentWeather(
          roundCoordinate(position.coords.latitude),
          roundCoordinate(position.coords.longitude),
          controller.signal,
        );

        if (isActive) {
          setWeather({ status: "ready", data });
        }
      } catch {
        if (isActive && !controller.signal.aborted) {
          setWeather({
            status: "error",
            message:
              "No se pudo cargar el clima. Comprueba tu conexión e inténtalo más tarde.",
          });
        }
      }
    }

    void loadWeather();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, []);

  return weather;
}
