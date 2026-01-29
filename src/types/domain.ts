export interface DailyWeather {
    date: string;
    temperature_2m_max: number;
    temperature_2m_min: number;
}

export interface HourlyWeather {
    condition: ReactNode;
    time: string;
    temperature_2m: number;
}
