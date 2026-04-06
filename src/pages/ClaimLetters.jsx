import { ChevronRight } from "lucide-react";
import BackHeader from "../components/BackHeader";
import { claimLetters } from "../data/mockData";

export default function ClaimLetters() {
  return (
    <div className="bg-white min-h-full">
      <BackHeader />
      <h1 className="text-[28px] font-bold text-va-dark px-4 mt-2 mb-2">Claim letters</h1>
      <p className="text-base text-va-dark px-4 mb-4">
        You can download your claim letters. We also mail you these letters.
      </p>
      {claimLetters.map((letter, i) => (
        <button
          key={i}
          onClick={() => alert("This is a mock")}
          className="w-full flex items-center justify-between px-4 py-4 border-b border-va-border text-left"
        >
          <div className="flex-1 min-w-0 pr-3">
            <p className="font-bold text-va-dark text-base">{letter.date} letter</p>
            <p className="text-sm text-va-secondary mt-0.5">{letter.type}</p>
          </div>
          <ChevronRight size={20} className="text-va-link shrink-0" />
        </button>
      ))}
    </div>
  );
}
