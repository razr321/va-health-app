import { useState } from "react";
import { Pill, Clock, User } from "lucide-react";
import BackHeader from "../components/BackHeader";
import SegmentedControl from "../components/SegmentedControl";
import StatusBadge from "../components/StatusBadge";
import { medications } from "../data/kantaraData";

function MedCard({ med, badge }) {
  return (
    <div className="bg-white border border-va-border rounded-lg p-4 mb-3">
      <div className="flex items-start justify-between mb-2">
        <p className="font-bold text-va-dark text-sm pr-2">{med.name}</p>
        <StatusBadge label={badge} />
      </div>
      <div className="space-y-1.5 text-sm text-va-secondary">
        <div className="flex items-center gap-2">
          <Pill size={14} className="shrink-0" /> {med.dosage}
        </div>
        <div className="flex items-center gap-2">
          <Clock size={14} className="shrink-0" /> {med.frequency}
        </div>
        <div className="flex items-center gap-2">
          <User size={14} className="shrink-0" /> {med.prescriber}
        </div>
      </div>
      <button
        onClick={() => alert("This is a mock")}
        className="text-va-link text-sm font-semibold mt-3"
      >
        View Source Document &gt;
      </button>
    </div>
  );
}

export default function MedicationsPage() {
  const [tab, setTab] = useState("Unknown");
  const tabs = ["Active", "Inactive", "Unknown"];

  const badge = { Active: "Active", Inactive: "Inactive", Unknown: "Unknown Period" };
  const data = { Active: medications.active, Inactive: medications.inactive, Unknown: medications.unknown };

  return (
    <div className="bg-white min-h-full">
      <BackHeader showHelp />
      <h1 className="text-[28px] font-bold text-va-dark px-4 mt-2">Medications</h1>
      <p className="text-sm text-va-secondary px-4 mb-3">Your current prescriptions</p>
      <SegmentedControl options={tabs} active={tab} onChange={setTab} />
      <div className="px-4 mt-2">
        {data[tab].map((med, i) => (
          <MedCard key={i} med={med} badge={badge[tab]} />
        ))}
      </div>
    </div>
  );
}
