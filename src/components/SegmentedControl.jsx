export default function SegmentedControl({ options, active, onChange }) {
  return (
    <div className="flex border border-va-border rounded-md overflow-hidden mx-4 my-3">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`flex-1 py-2.5 text-center text-sm font-semibold transition-colors ${
            active === opt
              ? "bg-va-blue text-white"
              : "bg-white text-va-dark"
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
