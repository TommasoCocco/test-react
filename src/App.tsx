import "./App.css";
import { fetchLast7DaysWeather, fetchDailyWeather } from "./libs/openmeteo";
import WheatherPage from "./WheatherPage";
import Nav from "./Nav";

// Edalab coordinates 45.394240, 11.021696
const latitude = 45.39424;
const longitude = 11.021696;

function App() {
  // Methods
  const onFetchLast7DaysWeatherClick = async () => {
    const weather = await fetchLast7DaysWeather(latitude, longitude);
    console.log(weather);
  };

  const onFetchDailyWeatherClick = async () => {
    const weather = await fetchDailyWeather(latitude, longitude);
    console.log(weather);
  };

  return (
    <main>
      <Nav></Nav>
      <WheatherPage></WheatherPage>

      <button onClick={onFetchLast7DaysWeatherClick}>
        Fetch Last 7 Days Weather
      </button>
      <button onClick={onFetchDailyWeatherClick}>Fetch Daily Weather</button>
    </main>
  );
}

export default App;
