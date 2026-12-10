export type CurrentWeather = {
  temperature: number;
  weatherCode: number;
};

type OpenMeteoResponse = {
  current_weather: {
    temperature: number;
    weathercode: number;
  };
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isOpenMeteoResponse(payload: unknown): payload is OpenMeteoResponse {
  if (!isRecord(payload) || !isRecord(payload.current_weather)) {
    return false;
  }

  const { temperature, weathercode } = payload.current_weather;
  return (
    typeof temperature === "number" &&
    Number.isFinite(temperature) &&
    typeof weathercode === "number" &&
    Number.isInteger(weathercode)
  );
}

export async function fetchCurrentWeather(
  latitude: number,
  longitude: number,
  signal: AbortSignal,
): Promise<CurrentWeather> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current_weather: "true",
    temperature_unit: "celsius",
  });
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?${params.toString()}`,
    { signal },
  );

  if (!response.ok) {
    throw new Error(`Open-Meteo request failed: ${response.status}`);
  }

  const payload: unknown = await response.json();
  if (!isOpenMeteoResponse(payload)) {
    throw new Error("Open-Meteo returned an invalid response");
  }

  return {
    temperature: payload.current_weather.temperature,
    weatherCode: payload.current_weather.weathercode,
  };
}
