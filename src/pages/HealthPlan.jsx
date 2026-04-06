import { useState } from "react";
import { FileText, Calendar } from "lucide-react";
import BackHeader from "../components/BackHeader";
import SegmentedControl from "../components/SegmentedControl";
import StatusBadge from "../components/StatusBadge";
import PriorityBadge from "../components/PriorityBadge";
import Modal from "../components/Modal";
import { healthSummary, goals } from "../data/kantaraData";

export default function HealthPlan() {
  const [tab, setTab] = useState("Recent Summaries");
  const [showSummary, setShowSummary] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);

  return (
    <div className="bg-white min-h-full">
      <BackHeader />
      <div className="px-4 mt-2">
        <div className="flex items-center gap-2 mb-2">
          <StatusBadge label="Auto-updated" />
          <span className="text-xs text-va-secondary">2m ago</span>
          <button className="text-va-link text-xs font-semibold ml-auto">Refresh</button>
        </div>
        <h1 className="text-[28px] font-bold text-va-dark">My Health Plan</h1>
        <p className="text-sm text-va-secondary mb-3">Your personalized health plan</p>
      </div>

      <SegmentedControl options={["Recent Summaries", "Goals & Interventions"]} active={tab} onChange={setTab} />

      {tab === "Recent Summaries" ? (
        <div className="px-4 mt-2">
          <div className="bg-white border border-va-border rounded-lg p-4">
            <div className="flex gap-3">
              <FileText size={20} className="text-va-link shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-sm text-va-dark">{healthSummary.title}</p>
                <p className="text-xs text-va-secondary mt-1">{healthSummary.date} · {healthSummary.type}</p>
                <p className="text-xs text-va-secondary mt-2 line-clamp-2">{healthSummary.preview}</p>
                <button
                  onClick={() => setShowSummary(true)}
                  className="text-va-link text-sm font-semibold mt-2"
                >
                  View Full Summary &gt;
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="px-4 mt-2 space-y-3">
          {goals.map((goal, i) => (
            <button
              key={i}
              onClick={() => setSelectedGoal(goal)}
              className="w-full text-left bg-white border border-va-border rounded-lg p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-va-secondary tracking-wide">{goal.category}</span>
                <PriorityBadge priority={goal.priority} />
              </div>
              <p className="text-sm text-va-dark line-clamp-2">{goal.description}</p>
              <div className="flex items-center gap-1.5 mt-2 text-xs text-va-secondary">
                <Calendar size={12} />
                {goal.timeline}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Health Summary Modal */}
      {showSummary && (
        <Modal title="Health Summary" onClose={() => setShowSummary(false)}>
          <div className="flex gap-3 mb-4">
            <FileText size={18} className="text-va-link shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm text-va-dark">{healthSummary.title}</p>
              <p className="text-xs text-va-secondary">{healthSummary.date} · {healthSummary.type}</p>
            </div>
          </div>
          <p className="text-sm text-va-dark mb-4 leading-relaxed">{healthSummary.body}</p>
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
        </Modal>
      )}

      {/* Action Item Modal */}
      {selectedGoal && (
        <Modal title="Action Item" onClose={() => setSelectedGoal(null)}>
          <div className="flex items-center gap-3 mb-4">
            <PriorityBadge priority={selectedGoal.priority} />
            <StatusBadge label={selectedGoal.status} />
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-xs font-bold text-va-secondary tracking-wide mb-1">CATEGORY</p>
              <p className="text-base text-va-link font-semibold">{selectedGoal.category}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-va-secondary tracking-wide mb-1">DESCRIPTION</p>
              <p className="text-sm text-va-dark leading-relaxed">{selectedGoal.description}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-va-secondary tracking-wide mb-1">TIMELINE</p>
              <div className="flex items-center gap-1.5">
                <Calendar size={14} className="text-va-secondary" />
                <p className="text-sm text-va-dark">{selectedGoal.timeline}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-va-secondary tracking-wide mb-1">CREATED</p>
              <p className="text-sm text-va-dark">{selectedGoal.created}</p>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
