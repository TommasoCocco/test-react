import "./WheatherPage.css";
import { useEffect, useState } from "react";
import type { HourlyWeather } from "./types/domain.ts";

import { Sun, CloudFog, CloudDrizzle } from "lucide-react";
import { fetchDailyWeather } from "./libs/openmeteo.ts";

const getIconForCondition = (condition: string) => {
  switch (condition) {
    case "Sunny":
      return <Sun />;
    case "Fog":
      return <CloudFog />;
    case "Drizzle":
      return <CloudDrizzle />;
    default:
      return <Sun />;
  }
};

function WheaterPage() {
  const [timelineData, setTimelineData] = useState<HourlyWeather[]>([]);
  const [currentTemp, setCurrentTemp] = useState<number | null>(null);

  /*  const state = useWeatherStore(); */

  useEffect(() => {
    const getWeather = async () => {
      try {
        const data = await fetchDailyWeather(45.39424, 11.021696);
        setCurrentTemp(data[0]?.temperature_2m ?? null);
        const formatted = data.map((item) => ({
          ...item,
          condition: "Sunny",
        }));
        setTimelineData(formatted);
      } catch (err) {
        console.error("Errore fetch meteo:", err);
      }
    };
    getWeather();
  }, []);

  return (
    <>
      <div className="container">
        <div className="wrapper">
          <div className="location-name">
            <h1>Verona</h1>
          </div>
          <div className="wheather-info">
            <div className="current-temperature">
              <h1>
                {currentTemp !== null ? currentTemp + "°C" : "Loading..."}
              </h1>
            </div>
            <div className="condition"></div>
          </div>
          <div className="wheather-timeline">
            {timelineData.map((item, index) => (
              <div key={index} className="timeline-item">
                <div className="time">{item.time}</div>
                <div className="temp">{item.temperature_2m}°C</div>
                <div className="cond">{item.condition}</div>
                <div className="icon">
                  {getIconForCondition(item.condition)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default WheaterPage;
