import { useState } from "react";
import { Search, FileText } from "lucide-react";
import BackHeader from "../components/BackHeader";
import AccordionRow from "../components/AccordionRow";
import BiomarkerCard from "../components/BiomarkerCard";
import RangeBar from "../components/RangeBar";
import Modal from "../components/Modal";
import { labCategories } from "../data/kantaraData";

export default function LabResults() {
  const [expanded, setExpanded] = useState("Blood");
  const [selectedBio, setSelectedBio] = useState(null);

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
        <h1 className="text-[28px] font-bold text-va-dark">Lab Results</h1>
        <p className="text-sm text-va-secondary mb-4">Latest biomarker analysis</p>

        {/* Summary badges */}
        <div className="flex gap-3 mb-5">
          <div className="flex-1 bg-green-50 border border-va-green rounded-lg py-3 text-center">
            <p className="text-2xl font-bold text-va-green">100</p>
            <p className="text-xs font-semibold text-va-green">IN RANGE</p>
          </div>
          <div className="flex-1 bg-red-50 border border-va-red rounded-lg py-3 text-center">
            <p className="text-2xl font-bold text-va-red">11</p>
            <p className="text-xs font-semibold text-va-red">OUT OF RANGE</p>
          </div>
        </div>
      </div>

      {/* Category accordion */}
      {labCategories.map((cat) => (
        <AccordionRow
          key={cat.name}
          title={cat.name}
          subtitle={`${cat.count} biomarker${cat.count !== 1 ? "s" : ""}`}
          expanded={expanded === cat.name}
          onToggle={() => setExpanded(expanded === cat.name ? null : cat.name)}
        >
          {cat.biomarkers.length > 0 ? (
            <div className="grid grid-cols-2 gap-2">
              {cat.biomarkers.map((bio, i) => (
                <BiomarkerCard key={i} biomarker={bio} onClick={() => setSelectedBio(bio)} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-va-secondary text-center py-4">No detailed data available in mock</p>
          )}
        </AccordionRow>
      ))}

      {/* Biomarker Detail Modal */}
      {selectedBio && (
        <Modal title={selectedBio.name} onClose={() => setSelectedBio(null)}>
          <div className="mb-4">
            <p className="text-xs font-bold text-va-secondary mb-1">RESULT</p>
            <p className={`text-2xl font-bold ${selectedBio.status === "normal" ? "text-va-green" : "text-va-red"}`}>
              {selectedBio.value} <span className="text-sm font-normal text-va-secondary">{selectedBio.unit}</span>
            </p>
            <p className={`text-sm font-semibold ${selectedBio.status === "normal" ? "text-va-green" : "text-va-red"}`}>
              {selectedBio.status === "normal" ? "Normal" : "Out of Range"}
            </p>
          </div>

          <div className="mb-4">
            <p className="text-xs font-bold text-va-secondary mb-1">LATEST DATE</p>
            <div className="flex items-center gap-1.5">
              <FileText size={14} className="text-va-secondary" />
              <p className="text-sm text-va-dark">{selectedBio.date}</p>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-xs font-bold text-va-secondary mb-1">REFERENCE RANGE</p>
            <RangeBar
              value={selectedBio.value}
              refMin={selectedBio.refMin}
              refMax={selectedBio.refMax}
              rangeMax={selectedBio.rangeMax}
            />
            <p className="text-xs text-va-secondary mt-3">
              Target: {selectedBio.refMin}–{selectedBio.refMax} {selectedBio.unit}
            </p>
          </div>

          <div className="mb-4">
            <p className="text-xs font-bold text-va-secondary mb-1">HISTORICAL TREND</p>
            <div className="h-16 flex items-end gap-4 border-b border-va-border pb-2">
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-va-link" />
                <span className="text-[10px] text-va-secondary mt-1">{selectedBio.value}</span>
                <span className="text-[10px] text-va-secondary">Sep 25</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-va-secondary mb-1">CATEGORY</p>
            <span className="text-xs font-semibold text-va-link bg-va-link/10 px-3 py-1 rounded-full">Blood</span>
          </div>
        </Modal>
      )}
    </div>
  );
}
