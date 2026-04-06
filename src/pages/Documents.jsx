import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Upload } from "lucide-react";
import BackHeader from "../components/BackHeader";
import SegmentedControl from "../components/SegmentedControl";
import StatusBadge from "../components/StatusBadge";

export default function Documents() {
  const [tab, setTab] = useState("Verified (1)");
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-full relative">
      <BackHeader />
      <div className="px-4 mt-2">
        <div className="flex items-center gap-2 mb-2">
          <StatusBadge label="Auto-updated" />
          <span className="text-xs text-va-secondary">2m ago</span>
          <button className="text-va-link text-xs font-semibold ml-auto">Refresh</button>
        </div>
      </div>

      <SegmentedControl options={["Verified (1)", "Pending (0)"]} active={tab} onChange={setTab} />

      {tab === "Verified (1)" ? (
        <div className="px-4 mt-2">
          <div className="bg-white border border-va-border rounded-lg p-4">
            <div className="flex gap-3">
              <FileText size={20} className="text-va-link shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-bold text-sm text-va-dark">
                  Comprehensive Patient Health Summary and Lab Results (2015-2025)
                </p>
                <div className="flex items-center gap-2 mt-1.5">
                  <StatusBadge label="Verified" />
                </div>
                <div className="text-xs text-va-secondary mt-2 space-y-0.5">
                  <p>Type: Patient Health Summary</p>
                  <p>Uploaded: 11/14/2025, 5:49 PM</p>
                  <p>Diagnosis: Annual physical exam - Primary</p>
                </div>
                <p className="text-xs text-va-secondary mt-2 line-clamp-2">
                  The document comprises two patient health summaries, one generated on September 10, 2025...
                </p>
                <div className="flex items-center gap-4 mt-3">
                  <button
                    onClick={() => navigate("/health/ai-advisor")}
                    className="text-va-link text-sm font-semibold border border-va-link rounded-md px-4 py-1.5"
                  >
                    Chat
                  </button>
                  <button
                    onClick={() => navigate("/health/documents/1")}
                    className="text-va-link text-sm font-semibold"
                  >
                    View Details &gt;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="px-4 py-8 text-center text-va-secondary">No pending documents</div>
      )}

      {/* Floating upload button */}
      <button
        onClick={() => alert("This is a mock")}
        className="fixed bottom-20 right-4 w-14 h-14 rounded-full bg-va-link flex items-center justify-center shadow-lg z-10"
        style={{ maxWidth: "430px" }}
      >
        <Upload size={22} className="text-white" />
      </button>
    </div>
  );
}
