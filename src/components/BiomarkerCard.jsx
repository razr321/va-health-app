export default function BiomarkerCard({ biomarker, onClick }) {
  const isNormal = biomarker.status === "normal";
  return (
    <button
      onClick={onClick}
      className="bg-white border border-va-border rounded-lg p-3 text-left"
    >
      <div className="flex items-start justify-between mb-1">
        <p className="font-bold text-xs text-va-dark leading-tight pr-2">{biomarker.name}</p>
        <span className={`w-2.5 h-2.5 rounded-full shrink-0 mt-0.5 ${isNormal ? "bg-va-green" : "bg-va-red"}`} />
      </div>
      <p className="text-xl font-bold text-va-dark">{biomarker.value}</p>
      <p className="text-xs text-va-secondary">{biomarker.unit}</p>
    </button>
  );
}
