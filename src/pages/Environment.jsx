import { useState } from "react";
import { Sun, Leaf, Droplets, MapPin } from "lucide-react";
import BackHeader from "../components/BackHeader";
import BarChart from "../components/BarChart";
import { environmentData as env } from "../data/kantaraData";

export default function Environment() {
  const [unit, setUnit] = useState("C");
  const toF = (c) => Math.round(c * 9 / 5 + 32);
  const temp = unit === "C" ? env.temp : toF(env.temp);
  const high = unit === "C" ? env.high : toF(env.high);
  const deg = `°${unit}`;

  const allVals = [...env.tempHistory, ...env.tempForecast].map(v => unit === "C" ? v : toF(v));
  const allLabels = [...env.historyLabels, ...env.forecastLabels];

  return (
    <div className="bg-white min-h-full">
      <BackHeader />
      <div className="px-4 mt-2">
        <div className="flex items-center justify-between mb-1">
          <div />
          <div className="flex gap-2 text-sm">
            <button onClick={() => setUnit("C")} className={unit === "C" ? "text-va-link font-bold" : "text-va-secondary"}>°C</button>
            <span className="text-va-secondary">/</span>
            <button onClick={() => setUnit("F")} className={unit === "F" ? "text-va-link font-bold" : "text-va-secondary"}>°F</button>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-sm text-va-secondary mb-1">
          <MapPin size={14} /> {env.location}
        </div>
        <p className="text-sm text-va-secondary mb-1">{env.date}</p>
        <p className="text-xs text-va-secondary mb-4">Using your current location for Environment data.</p>

        {/* Weather card */}
        <div className="bg-va-light rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-4xl font-bold text-va-dark">{temp}{deg}</p>
              <p className="text-base text-va-secondary">{env.condition}</p>
            </div>
            <Sun size={40} className="text-va-link" />
          </div>
          <div className="flex items-center justify-between text-xs text-va-secondary">
            <span>Precipitation: {env.precipitation}</span>
            <span>US AQI: {env.aqi}</span>
            <span>Radiation: {env.radiation}</span>
          </div>
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-va-light rounded-lg p-3">
            <p className="text-xs text-va-secondary mb-1">Temperature</p>
            <p className="text-xl font-bold text-va-dark">{temp}{deg}</p>
            <p className="text-xs text-va-secondary">High: {high}{deg}</p>
          </div>
          <div className="bg-va-light rounded-lg p-3">
            <p className="text-xs text-va-secondary mb-1">Precipitation</p>
            <p className="text-xl font-bold text-va-dark">{env.precipitation}</p>
            <p className="text-xs text-va-secondary">Chance: {env.precipChance}</p>
          </div>
        </div>

        {/* Air Quality */}
        <div className="bg-va-light rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Leaf size={18} className="text-va-green" />
            <p className="text-2xl font-bold text-va-dark">{env.aqi}</p>
          </div>
          <p className="text-sm text-va-secondary mb-3">{env.aqiLabel} · driver: {env.aqiDriver}</p>
          <div className="grid grid-cols-2 gap-2">
            {env.pollutants.map((p, i) => (
              <div key={i} className="text-xs">
                <span className="font-semibold text-va-dark">{p.name}: </span>
                <span className="text-va-secondary">{p.value}</span>
                <p className="text-va-green text-[10px]">{p.status}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Temperature chart */}
        <div className="mb-6">
          <h3 className="text-base font-bold text-va-dark mb-2">Max Temperature History &amp; Forecast</h3>
          <div className="flex items-center gap-4 text-xs text-va-secondary mb-2">
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-va-link rounded-sm inline-block" /> Past</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-va-link/40 rounded-sm inline-block" /> Forecast</span>
          </div>
          <BarChart
            values={allVals}
            labels={allLabels}
            forecastStart={env.tempHistory.length}
            maxVal={35}
          />
        </div>
      </div>
    </div>
  );
}
