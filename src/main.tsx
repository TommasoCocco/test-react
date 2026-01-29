import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import WheatherPage from "./WheatherPage.tsx";
import Settings from "./Settings.tsx";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route index element={<App />} />
      <Route path="wheatherPage" element={<WheatherPage />} />
      <Route path="settings" element={<Settings />} />
    </Routes>
  </BrowserRouter>
);
