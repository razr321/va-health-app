import { useState } from "react";
import { ChevronRight } from "lucide-react";
import BackHeader from "../components/BackHeader";
import SegmentedControl from "../components/SegmentedControl";
import { claims } from "../data/mockData";

export default function ClaimsHistory() {
  const [tab, setTab] = useState("Closed");

  return (
    <div className="bg-white min-h-full">
      <BackHeader />
      <h1 className="text-[28px] font-bold text-va-dark px-4 mt-2 mb-1">Claims history</h1>
      <SegmentedControl options={["Active", "Closed"]} active={tab} onChange={setTab} />

      {tab === "Closed" ? (
        <div className="px-4">
          <p className="text-sm text-va-secondary mb-4">
            Your closed claims, decision reviews, and appeals
          </p>
          {claims.map((claim, i) => (
            <button
              key={i}
              onClick={() => alert("This is a mock")}
              className="w-full text-left border-b border-va-border pb-4 mb-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-bold text-va-dark text-base">{claim.title}</p>
                  {claim.badge && (
                    <span className="inline-block mt-1.5 text-xs border border-va-border rounded-full px-3 py-1 text-va-secondary">
                      {claim.badge}
                    </span>
                  )}
                  <p className="text-sm text-va-secondary mt-1.5">{claim.received}</p>
                  <p className="text-sm text-va-dark">{claim.step}</p>
                  <p className="text-sm text-va-secondary">{claim.moved}</p>
                </div>
                <ChevronRight size={20} className="text-va-link shrink-0 mt-1" />
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="px-4 py-8 text-center text-va-secondary">
          No active claims
        </div>
      )}
    </div>
  );
}
