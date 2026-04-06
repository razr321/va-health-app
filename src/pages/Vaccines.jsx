import { ChevronRight } from "lucide-react";
import BackHeader from "../components/BackHeader";
import { vaccines } from "../data/mockData";

export default function Vaccines() {
  return (
    <div className="bg-white min-h-full">
      <BackHeader />
      <h1 className="text-[28px] font-bold text-va-dark px-4 mt-2 mb-2">Vaccines</h1>
      {vaccines.map((v, i) => (
        <button
          key={i}
          onClick={() => alert("This is a mock")}
          className="w-full flex items-center justify-between px-4 py-4 border-b border-va-border text-left"
        >
          <div className="flex-1 min-w-0 pr-3">
            <p className="font-bold text-va-dark text-base uppercase">{v.name}</p>
            <p className="text-sm text-va-secondary mt-0.5">{v.date}</p>
          </div>
          <ChevronRight size={20} className="text-va-link shrink-0" />
        </button>
      ))}
    </div>
  );
}
