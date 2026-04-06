import { Heart, Wind, Ruler, Scale, Gauge, Thermometer } from "lucide-react";
import BackHeader from "../components/BackHeader";
import StatusBadge from "../components/StatusBadge";
import { vitalSigns } from "../data/kantaraData";

const iconMap = {
  heart: Heart,
  wind: Wind,
  ruler: Ruler,
  scale: Scale,
  gauge: Gauge,
  thermometer: Thermometer,
};

export default function VitalSigns() {
  return (
    <div className="bg-white min-h-full">
      <BackHeader />
      <div className="px-4 mt-2">
        <div className="flex items-center gap-2 mb-2">
          <StatusBadge label="Auto-updated" />
          <span className="text-xs text-va-secondary">2m ago</span>
          <button className="text-va-link text-xs font-semibold ml-auto">Refresh</button>
        </div>
        <h1 className="text-[28px] font-bold text-va-dark">Vital Signs</h1>
        <p className="text-sm text-va-secondary mb-4">Your recent measurements</p>

        <div className="bg-white border border-va-border rounded-lg p-4">
          <div className="grid grid-cols-2 gap-4">
            {vitalSigns.map((v, i) => {
              const Icon = iconMap[v.icon] || Heart;
              const hasValue = v.value !== "Not recorded";
              return (
                <div key={i} className="flex items-center gap-2.5">
                  <Icon size={18} className={hasValue ? "text-va-link" : "text-va-secondary"} />
                  <div>
                    <p className="text-xs text-va-secondary">{v.label}</p>
                    <p className={`text-sm font-bold ${hasValue ? "text-va-dark" : "text-va-secondary italic"}`}>
                      {v.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <button className="text-va-link text-sm font-semibold mt-4 block">Show Details</button>
          <button onClick={() => alert("This is a mock")} className="text-va-link text-sm font-semibold mt-2 block">
            View Source Document &gt;
          </button>
        </div>
      </div>
    </div>
  );
}
