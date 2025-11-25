import type { DailyWeather, HourlyWeather } from '../types/domain';
import type {
    OpenMeteoDailyWeatherResponse,
    OpenMeteoHourlyWeatherResponse
} from '../types/openmeteo-responses';

export async function fetchLast7DaysWeather(
    latitude: number,
    longitude: number
): Promise<DailyWeather[]> {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - 7);

    const startDate = start.toISOString().split('T')[0];
    const endDate = end.toISOString().split('T')[0];

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min&start_date=${startDate}&end_date=${endDate}&timezone=auto`;

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Error in API call');
    }

    const data = (await response.json()) as OpenMeteoDailyWeatherResponse;

    return data.daily.time.map((date, index) => ({
        date,
        temperature_2m_max: data.daily.temperature_2m_max[index]!,
        temperature_2m_min: data.daily.temperature_2m_min[index]!
    }));
}

export async function fetchDailyWeather(
    latitude: number,
    longitude: number,
    date?: Date
): Promise<HourlyWeather[]> {
    const targetDate = date || new Date();
    const dateString = targetDate.toISOString().split('T')[0];

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m&start_date=${dateString}&end_date=${dateString}&timezone=auto`;

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Error in API call');
    }

    const data = (await response.json()) as OpenMeteoHourlyWeatherResponse;

    return data.hourly.time.map((time, index) => ({
        time,
        temperature_2m: data.hourly.temperature_2m[index]!
    }));
}
