import { useNavigate } from "react-router-dom";

export default function TileCard({ icon: Icon, iconColor, title, description, to, highlight }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(to)}
      className={`bg-white rounded-lg p-3 text-left shadow-sm border flex flex-col items-center text-center gap-2 ${
        highlight ? "border-[#D4A046] border-2" : "border-va-border"
      }`}
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center"
        style={{ backgroundColor: iconColor + "20" }}
      >
        <Icon size={20} style={{ color: iconColor }} />
      </div>
      <p className="font-bold text-sm text-va-dark leading-tight">{title}</p>
      <p className="text-xs text-va-secondary leading-tight">{description}</p>
    </button>
  );
}
