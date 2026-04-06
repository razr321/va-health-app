import { useState } from "react";
import BackHeader from "../components/BackHeader";
import NoteCard from "../components/NoteCard";
import { healthNotes } from "../data/kantaraData";

const categories = ["General", "Medical", "Administrative", "Follow-up", "Feedback"];
const priorities = ["Low", "Medium", "High"];

const catColors = {
  General: "bg-va-green text-white",
  Medical: "bg-va-link text-white",
  Administrative: "bg-va-blue text-white",
  "Follow-up": "bg-amber-500 text-white",
  Feedback: "bg-purple-500 text-white",
};
const priColors = {
  Low: "bg-green-100 text-va-green border-va-green",
  Medium: "bg-amber-50 text-amber-600 border-amber-500",
  High: "bg-red-100 text-va-red border-va-red",
};

export default function HealthNotes() {
  const [selectedCat, setSelectedCat] = useState("General");
  const [selectedPri, setSelectedPri] = useState("Medium");

  return (
    <div className="bg-white min-h-full">
      <BackHeader />
      <div className="px-4 mt-2">
        <h1 className="text-[28px] font-bold text-va-dark">Health Notes</h1>
        <p className="text-xs text-va-secondary mb-1">Last updated: 11:58 AM</p>
        <p className="text-sm text-va-secondary mb-4">
          Add and view notes about your health. These are personal to you. For example, you can add notes for your next doctor follow-up.
        </p>

        {/* New note form */}
        <div className="bg-white border border-va-border rounded-lg p-4 mb-6">
          <textarea
            placeholder="Add a new note..."
            className="w-full bg-va-light rounded-lg p-3 text-sm text-va-dark outline-none resize-none h-20 placeholder:text-va-secondary mb-3"
          />
          <div className="mb-3">
            <div className="flex flex-wrap gap-1.5">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCat(c)}
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    selectedCat === c ? catColors[c] : "bg-gray-100 text-va-secondary"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="mb-3">
            <div className="flex gap-1.5">
              {priorities.map((p) => (
                <button
                  key={p}
                  onClick={() => setSelectedPri(p)}
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                    selectedPri === p ? priColors[p] : "bg-gray-100 text-va-secondary border-transparent"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => alert("This is a mock")}
            className="w-full bg-va-link text-white py-2.5 rounded-md font-bold text-sm"
          >
            Add Note
          </button>
        </div>

        {/* Notes list */}
        {healthNotes.map((note, i) => (
          <NoteCard key={i} note={note} />
        ))}
      </div>
    </div>
  );
}
