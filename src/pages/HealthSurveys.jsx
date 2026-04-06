import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ClipboardList } from "lucide-react";
import BackHeader from "../components/BackHeader";
import SegmentedControl from "../components/SegmentedControl";

export default function HealthSurveys() {
  const [tab, setTab] = useState("Pending");
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-full">
      <BackHeader />
      <h1 className="text-[28px] font-bold text-va-dark px-4 mt-2 mb-3">Surveys</h1>
      <SegmentedControl options={["Pending", "Completed"]} active={tab} onChange={setTab} />

      {tab === "Pending" ? (
        <div className="px-4 mt-2">
          <div className="bg-white border border-va-border rounded-lg p-4">
            <div className="flex gap-3">
              <ClipboardList size={20} className="text-va-link shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-va-dark text-sm">Patient Health &amp; Lifestyle Questionnaire</p>
                <p className="text-xs text-va-secondary mt-1">Assigned: 4/6/2026</p>
                <p className="text-xs text-va-secondary mt-1 line-clamp-2">
                  Our goal is to create a personalized 90-day plan that fits your routines, preferences, and s...
                </p>
                <button
                  onClick={() => navigate("/health/surveys/take")}
                  className="text-va-link text-sm font-semibold mt-2"
                >
                  Start Survey
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="px-4 py-8 text-center text-va-secondary">No completed surveys</div>
      )}
    </div>
  );
}
