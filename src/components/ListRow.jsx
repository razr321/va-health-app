import { useNavigate } from "react-router-dom";
import { CircleArrowRight } from "lucide-react";

export default function ListRow({ label, to, subtitle, icon = "arrow" }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => (to ? navigate(to) : alert("This is a mock"))}
      className="w-full flex items-center justify-between py-4 px-4 border-b border-va-border text-left bg-white"
    >
      <div className="flex-1 min-w-0">
        <span className="text-base text-va-dark">{label}</span>
        {subtitle && (
          <p className="text-sm text-va-secondary mt-0.5">{subtitle}</p>
        )}
      </div>
      {icon === "arrow" ? (
        <CircleArrowRight size={24} className="text-va-link shrink-0 ml-3" fill="#0071BB" stroke="white" />
      ) : (
        <span className="text-va-link text-xl shrink-0 ml-3">&#x203A;</span>
      )}
    </button>
  );
}
