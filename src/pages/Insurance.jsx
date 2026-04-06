import { ShieldCheck } from "lucide-react";
import BackHeader from "../components/BackHeader";

export default function Insurance() {
  return (
    <div className="bg-white min-h-full">
      <BackHeader />
      <div className="px-4 mt-2">
        <h1 className="text-[28px] font-bold text-va-dark">Insurance</h1>
        <p className="text-sm text-va-secondary mb-4">Your insurance coverage details</p>

        <div className="bg-white border border-va-border rounded-lg p-4">
          <div className="flex items-center gap-3 mb-3">
            <ShieldCheck size={28} className="text-va-link" />
            <p className="font-bold text-va-dark text-lg">Primary Insurance</p>
          </div>
          <div className="text-sm text-va-dark space-y-1.5">
            <p><span className="text-va-secondary">Provider:</span> Star Health</p>
            <p><span className="text-va-secondary">Policy Number:</span> SH123456789</p>
            <p><span className="text-va-secondary">Group Number:</span> G789</p>
          </div>
        </div>
      </div>
    </div>
  );
}
