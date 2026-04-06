export default function RangeBar({ value, refMin, refMax, rangeMax }) {
  const pct = (v) => (v / rangeMax) * 100;
  const markerPos = Math.min(Math.max(pct(value), 2), 98);

  return (
    <div className="relative h-6 mt-2 mb-1">
      {/* Full range track */}
      <div className="absolute inset-x-0 top-2 h-2 bg-gray-200 rounded-full" />
      {/* Target range */}
      <div
        className="absolute top-2 h-2 bg-va-green/30 rounded-full"
        style={{ left: `${pct(refMin)}%`, width: `${pct(refMax) - pct(refMin)}%` }}
      />
      {/* Marker */}
      <div
        className="absolute top-0 w-0 h-0"
        style={{
          left: `${markerPos}%`,
          borderLeft: "6px solid transparent",
          borderRight: "6px solid transparent",
          borderTop: "8px solid #0071BB",
          transform: "translateX(-6px)",
        }}
      />
      {/* Labels */}
      <div className="absolute top-5 left-0 text-[10px] text-va-secondary">0</div>
      <div className="absolute top-5 text-[10px] text-va-secondary" style={{ left: `${pct(refMin)}%` }}>
        {refMin}
      </div>
      <div className="absolute top-5 text-[10px] text-va-secondary" style={{ left: `${pct(refMax)}%` }}>
        {refMax}
      </div>
      <div className="absolute top-5 right-0 text-[10px] text-va-secondary">{rangeMax}</div>
    </div>
  );
}
