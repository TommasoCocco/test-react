export interface OpenMeteoDailyWeatherResponse {
    latitude: number;
    longitude: number;
    elevation: number;
    generationtime_ms: number;
    utc_offset_seconds: number;
    timezone: string;
    timezone_abbreviation: string;
    daily: {
        time: string[];
        temperature_2m_max: number[];
        temperature_2m_min: number[];
    };
    daily_units: {
        time: string;
        temperature_2m_max: string;
        temperature_2m_min: string;
    };
}

export interface OpenMeteoHourlyWeatherResponse {
    latitude: number;
    longitude: number;
    elevation: number;
    generationtime_ms: number;
    utc_offset_seconds: number;
    timezone: string;
    timezone_abbreviation: string;
    hourly: {
        time: string[];
        temperature_2m: number[];
    };
    hourly_units: {
        time: string;
        temperature_2m: string;
    };
}
