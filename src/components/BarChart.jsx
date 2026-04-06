export default function BarChart({ values, labels, forecastStart, maxVal }) {
  const max = maxVal || Math.max(...values) + 5;
  return (
    <div className="flex items-end gap-1.5 h-40 mt-2">
      {values.map((v, i) => {
        const isForecast = forecastStart != null && i >= forecastStart;
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <span className="text-[10px] text-va-secondary">{v}°</span>
            <div
              className={`w-full rounded-t-sm ${isForecast ? "bg-va-link/40" : "bg-va-link"}`}
              style={{ height: `${(v / max) * 100}%` }}
            />
            <span className="text-[10px] text-va-secondary">{labels[i]}</span>
          </div>
        );
      })}
    </div>
  );
}
