import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { healthSummary } from "../data/kantaraData";

const tabs = ["Details", "Summary", "File Preview"];

export default function DocumentDetails() {
  const [tab, setTab] = useState("Details");
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-va-border">
        <div className="w-12" />
        <span className="font-bold text-va-dark text-base">Document Details</span>
        <button onClick={() => navigate(-1)} className="text-va-link font-semibold text-sm">Done</button>
      </div>

      {/* Tab bar */}
      <div className="flex border-b border-va-border">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2.5 text-center text-sm font-semibold ${
              tab === t ? "text-va-link border-b-2 border-va-link" : "text-va-secondary"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="px-4 py-4">
        {tab === "Details" && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs text-va-secondary bg-va-light px-2 py-0.5 rounded">Voice Record</span>
              <StatusBadge label="Verified" />
            </div>
            <p className="font-bold text-va-dark text-base mb-1">{healthSummary.title}</p>
            <p className="text-xs text-va-secondary mb-4">Uploaded: 11/14/2025, 5:49 PM</p>
            <button
              onClick={() => navigate("/health/ai-advisor")}
              className="w-full bg-va-link text-white py-3 rounded-md font-bold text-base mb-6"
            >
              Chat About This Document
            </button>
            <h3 className="text-sm font-bold text-va-secondary mb-2">Document Data</h3>
            <div className="space-y-2 text-sm text-va-dark">
              <p><span className="font-semibold">Sex:</span> male</p>
              <p className="leading-relaxed">
                <span className="font-semibold">Summary:</span> {healthSummary.body}{" "}
                {healthSummary.keyPoints.map((p) => `${p.title}: ${p.text}`).join(" ")}
              </p>
            </div>
          </div>
        )}

        {tab === "Summary" && (
          <div>
            <h2 className="text-lg font-bold text-va-dark mb-2">Detailed Summary</h2>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs bg-va-light px-2 py-0.5 rounded">🌐 EN</span>
              <button onClick={() => alert("This is a mock")} className="text-va-link text-sm font-semibold border border-va-link rounded-md px-3 py-1">
                🔊 Listen
              </button>
            </div>
            <p className="text-sm text-va-dark leading-relaxed mb-4">{healthSummary.body}</p>
            <ol className="list-decimal list-inside mb-2">
              <li className="font-bold text-sm text-va-dark mb-2">Key Health Points:</li>
            </ol>
            <ul className="space-y-3 ml-4">
              {healthSummary.keyPoints.map((pt, i) => (
                <li key={i} className="text-sm text-va-dark leading-relaxed">
                  <strong>{pt.title}:</strong> {pt.text}
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === "File Preview" && (
          <div>
            <div className="bg-va-light border border-va-border rounded-lg h-80 flex items-center justify-center mb-4">
              <p className="text-va-secondary text-sm">PDF Preview</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => alert("This is a mock")}
                className="flex-1 border-2 border-va-green text-va-green py-2.5 rounded-md font-bold text-sm"
              >
                Refresh
              </button>
              <button
                onClick={() => alert("This is a mock")}
                className="flex-1 bg-va-link text-white py-2.5 rounded-md font-bold text-sm"
              >
                Download PDF
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
