import { useState } from "react";
import { ChevronRight, Building2 } from "lucide-react";
import BackHeader from "../components/BackHeader";
import SegmentedControl from "../components/SegmentedControl";
import { appointments } from "../data/mockData";

export default function Appointments() {
  const [tab, setTab] = useState("Past");

  return (
    <div className="bg-white min-h-full">
      <BackHeader />
      <h1 className="text-[28px] font-bold text-va-dark px-4 mt-2 mb-1">Appointments</h1>
      <SegmentedControl options={["Upcoming", "Past"]} active={tab} onChange={setTab} />

      {tab === "Past" ? (
        <div className="px-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-va-dark">Select a past date range</span>
            <button className="text-va-link text-sm font-semibold">Reset</button>
          </div>
          <div className="flex gap-3 mb-3">
            <div className="flex-1">
              <label className="text-xs text-va-secondary">From</label>
              <div className="border border-va-border rounded-md px-3 py-2 text-sm text-va-link">
                January 05, 2026
              </div>
            </div>
            <div className="flex-1">
              <label className="text-xs text-va-secondary">To</label>
              <div className="border border-va-border rounded-md px-3 py-2 text-sm text-va-link">
                April 05, 2026
              </div>
            </div>
          </div>
          <button className="w-full bg-va-link text-white py-3 rounded-md font-bold text-base mb-6">
            Apply
          </button>

          <h3 className="text-lg font-bold text-va-dark mb-3">March 2026</h3>
          {appointments.map((apt, i) => (
            <div key={i} className="border-b border-va-border pb-4 mb-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-bold text-va-dark text-base">{apt.date}</p>
                  <p className="text-va-dark text-sm">{apt.time}</p>
                  {apt.travelClaimDays && (
                    <span className="inline-block mt-1.5 text-xs border border-va-border rounded-full px-3 py-1 text-va-secondary">
                      {apt.travelClaimDays} days to file travel claim
                    </span>
                  )}
                  <div className="flex items-center gap-1.5 mt-1.5 text-sm text-va-secondary">
                    <Building2 size={14} />
                    {apt.location}
                  </div>
                </div>
                <ChevronRight size={20} className="text-va-link shrink-0 mt-1" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="px-4 py-8 text-center text-va-secondary">
          No upcoming appointments
        </div>
      )}
    </div>
  );
}
