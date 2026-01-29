import { useNavigate } from "react-router";
import Nav from "./Nav";
import { create } from "zustand";
import "./Settings.css";

type State = {
  location: string;
  latitude: number;
  longitude: number;
};

type Actions = {
  updateLocation: (location: State["location"]) => void;
  updateLatitude: (latitude: State["latitude"]) => void;
  updateLongitude: (longitude: State["longitude"]) => void;
};

export const useWeatherStore = create<State & Actions>((set) => ({
  location: "Edalab",
  latitude: 45.39424,
  longitude: 11.021696,
  updateLocation: (location) => set(() => ({ location })),
  updateLatitude: (latitude) => set(() => ({ latitude: Number(latitude) })),
  updateLongitude: (longitude) => set(() => ({ longitude: Number(longitude) })),
}));

function Settings() {
  const navigate = useNavigate();
  const {
    location,
    latitude,
    longitude,
    updateLocation,
    updateLatitude,
    updateLongitude,
  } = useWeatherStore();

  const handleSave = () => {
    console.log("Settings saved:", { location, latitude, longitude });
    alert("Settings saved!");
    navigate("/");
  };

  return (
    <>
      <Nav />
      <div className="container">
        <div className="wrapper">
          <div className="heading">
            <h1>Settings</h1>
          </div>
          <div className="settings-content">
            <label>
              Location:
              <input
                onChange={(e) => updateLocation(e.currentTarget.value)}
                value={location}
                type="text"
              />
            </label>
            <label>
              Latitudine:
              <input
                onChange={(e) => updateLatitude(Number(e.currentTarget.value))}
                value={latitude}
                type="number"
              />
            </label>
            <label>
              Longitudine:
              <input
                onChange={(e) => updateLongitude(Number(e.currentTarget.value))}
                value={longitude}
                type="number"
              />
            </label>
          </div>
          <button onClick={handleSave} className="btn-settings">
            Save
          </button>
        </div>
      </div>
    </>
  );
}

export default Settings;
