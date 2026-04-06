import { Search } from "lucide-react";
import BackHeader from "../components/BackHeader";

export default function MedicalHistory() {
  return (
    <div className="bg-white min-h-full">
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-va-border">
        <button onClick={() => history.back()} className="text-va-link font-semibold text-base flex items-center gap-0">
          <span className="text-lg mr-0.5">‹</span> Back
        </button>
        <span className="font-bold text-va-dark text-lg">VA</span>
        <button onClick={() => alert("This is a mock")} className="text-va-link">
          <Search size={22} />
        </button>
      </div>

      <div className="px-4 mt-2">
        <h1 className="text-[28px] font-bold text-va-dark">Medical History</h1>
        <p className="text-sm text-va-secondary mb-4">Your complete health record</p>

        <h2 className="text-lg font-bold text-va-dark mb-3">Conditions</h2>
        <div className="bg-white border border-va-border rounded-lg p-4 mb-6">
          <p className="font-bold text-va-dark text-base">Annual physical exam - Primary</p>
          <div className="text-sm text-va-secondary space-y-1 mt-2">
            <p>Diagnosed: <span className="italic">Date is empty</span></p>
            <p>Status: <span className="text-va-green font-semibold">active</span></p>
            <p>Treating Physician: Dr. Richard Ellison</p>
          </div>
          <button onClick={() => alert("This is a mock")} className="text-va-link text-sm font-semibold mt-3">
            View Source Document &gt;
          </button>
        </div>

        <h2 className="text-lg font-bold text-va-dark mb-3">Surgeries</h2>
        <div className="bg-white border border-va-border rounded-lg p-4 mb-6">
          <p className="font-bold text-va-dark text-base">ECG 12 Lead</p>
          <div className="text-sm text-va-secondary space-y-1 mt-2">
            <p>Date: <span className="italic">Date is empty</span></p>
            <p>Surgeon: Dr. Richard Ellison</p>
            <p>
              Facility: VA New York Harbor Healthcare System; VA Hudson Valley Health Care System
            </p>
            <p>Notes: Final result</p>
          </div>
        </div>
      </div>
    </div>
  );
}
