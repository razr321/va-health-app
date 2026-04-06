import { useState } from "react";
import { Star, X } from "lucide-react";
import BackHeader from "../components/BackHeader";
import SegmentedControl from "../components/SegmentedControl";
import Modal from "../components/Modal";
import { careTeam } from "../data/kantaraData";

export default function CareTeam() {
  const [tab, setTab] = useState("Doctors (1)");
  const [selectedDoc, setSelectedDoc] = useState(null);

  return (
    <div className="bg-white min-h-full">
      <BackHeader />
      <h1 className="text-[28px] font-bold text-va-dark px-4 mt-2">Care Team</h1>
      <p className="text-sm text-va-secondary px-4 mb-3">Your assigned physicians</p>
      <SegmentedControl options={["Doctors (1)", "Caregivers (0)", "Consulted (0)"]} active={tab} onChange={setTab} />

      {tab === "Doctors (1)" ? (
        <div className="px-4 mt-2">
          {careTeam.doctors.map((doc, i) => (
            <button
              key={i}
              onClick={() => setSelectedDoc(doc)}
              className="w-full bg-white border border-va-border rounded-lg p-4 text-center mb-3"
            >
              <div className="w-14 h-14 rounded-full bg-va-link/10 flex items-center justify-center mx-auto mb-2">
                <span className="text-va-link font-bold text-lg">
                  {doc.name.split(" ").slice(1).map(n => n[0]).join("")}
                </span>
              </div>
              <p className="font-bold text-va-dark">{doc.name}</p>
              <p className="text-sm text-va-secondary">{doc.specialty} · {doc.location}</p>
              <div className="flex items-center justify-center gap-1 mt-1">
                <Star size={14} className="text-amber-500" fill="#D4A046" />
                <span className="text-sm text-va-dark">{doc.rating} · {doc.experience} exp.</span>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); alert("This is a mock"); }}
                className="text-va-link text-sm font-semibold mt-3"
              >
                Message Your Personal Care Advisor
              </button>
            </button>
          ))}
        </div>
      ) : (
        <div className="px-4 py-8 text-center text-va-secondary">No records found</div>
      )}

      {selectedDoc && (
        <Modal title="Doctor Profile" onClose={() => setSelectedDoc(null)}>
          <div className="text-center mb-4">
            <div className="w-16 h-16 rounded-full bg-va-link/10 flex items-center justify-center mx-auto mb-2">
              <span className="text-va-link font-bold text-xl">
                {selectedDoc.name.split(" ").slice(1).map(n => n[0]).join("")}
              </span>
            </div>
            <p className="font-bold text-va-dark text-lg">{selectedDoc.name}</p>
            <p className="text-sm text-va-secondary">{selectedDoc.specialty} · {selectedDoc.location}</p>
            <div className="flex items-center justify-center gap-1 mt-1">
              <Star size={14} className="text-amber-500" fill="#D4A046" />
              <span className="text-sm">{selectedDoc.rating} · {selectedDoc.experience} exp.</span>
            </div>
          </div>
          <h3 className="font-bold text-va-dark mb-2">Practice Locations</h3>
          <ul className="list-disc list-inside text-sm text-va-dark mb-4 space-y-1">
            {selectedDoc.practices.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
          <h3 className="font-bold text-va-dark mb-2">About</h3>
          <p className="text-sm text-va-dark mb-4 leading-relaxed">{selectedDoc.about}</p>
          <h3 className="font-bold text-va-dark mb-2">Expertise and Specializations</h3>
          <ul className="list-disc list-inside text-sm text-va-dark space-y-1">
            {selectedDoc.expertise.map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        </Modal>
      )}
    </div>
  );
}
