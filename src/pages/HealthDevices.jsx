import { Activity } from "lucide-react";
import BackHeader from "../components/BackHeader";

export default function HealthDevices() {
  return (
    <div className="bg-white min-h-full">
      <BackHeader />
      <div className="px-4 mt-2">
        <h1 className="text-[28px] font-bold text-va-dark">Health Dashboard</h1>
        <p className="text-sm text-va-secondary mb-8">Track your health metrics</p>

        <div className="flex flex-col items-center py-8">
          <Activity size={48} className="text-va-link mb-4" />
          <p className="text-base text-va-secondary text-center">Connect a device to see your health data</p>
        </div>

        <div className="mt-8">
          <h2 className="text-lg font-bold text-va-dark mb-3">Connected Sources</h2>
          <div className="bg-white border border-va-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                  <span className="text-lg">🍎</span>
                </div>
                <div>
                  <p className="font-bold text-va-dark text-sm">Apple Health</p>
                  <span className="text-xs text-va-secondary">Not Connected</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => alert("This is a mock")}
              className="w-full bg-va-link text-white py-3 rounded-md font-bold text-base"
            >
              Connect Apple Health
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
