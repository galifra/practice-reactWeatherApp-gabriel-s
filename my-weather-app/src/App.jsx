import React from "react";
import { Routes, Route } from "react-router-dom";
import CityList from "./CityList";
import CityForecast from "./CityForecast";

function App() {
  return (
    <Routes>
      <Route path="/" element={<CityList />} />
      <Route path="/forecast/:cityName" element={<CityForecast />} />
    </Routes>
  );
}

export default App;
