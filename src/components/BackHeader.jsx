import { useNavigate } from "react-router-dom";
import { ChevronLeft, CircleHelp } from "lucide-react";

export default function BackHeader({ title = "VA", showHelp = false }) {
  const navigate = useNavigate();
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-va-border">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-va-link font-semibold text-base gap-0"
      >
        <ChevronLeft size={20} />
        Back
      </button>
      <span className="font-bold text-va-dark text-lg absolute left-1/2 -translate-x-1/2">
        {title}
      </span>
      {showHelp ? (
        <button onClick={() => alert("This is a mock")} className="text-va-link">
          <CircleHelp size={24} />
        </button>
      ) : (
        <div className="w-10" />
      )}
    </div>
  );
}
