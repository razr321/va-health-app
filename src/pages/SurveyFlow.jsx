import { useState } from "react";
import { useNavigate } from "react-router-dom";

const options = ["Male", "Female", "Non-binary", "Prefer not to say"];
const ethnicities = ["White", "Black or African American", "Hispanic or Latino", "Asian", "Native American", "Pacific Islander", "Other"];

export default function SurveyFlow() {
  const navigate = useNavigate();
  const [gender, setGender] = useState(null);
  const [ethnicity, setEthnicity] = useState(null);
  const answered = (gender ? 1 : 0) + (ethnicity ? 1 : 0);
  const progress = Math.round((answered / 8) * 100);

  return (
    <div className="bg-white min-h-full">
      <div className="flex items-center justify-between px-4 py-3 border-b border-va-border">
        <button onClick={() => navigate(-1)} className="text-va-link font-semibold text-base">Close</button>
        <span className="font-semibold text-va-dark text-sm truncate mx-4">Patient Health &amp; Lifestyle Qu...</span>
        <div className="w-10" />
      </div>

      {/* Progress bar */}
      <div className="px-4 py-3">
        <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
          <div className="bg-va-link h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
        </div>
        <p className="text-xs text-va-secondary text-right">{progress}% Completed</p>
      </div>

      <div className="px-4">
        <div className="bg-va-light rounded-lg p-4 mb-6">
          <p className="text-sm text-va-dark leading-relaxed">
            Our goal is to create a personalized 90-day plan that fits your routines, preferences, and support system.
            Please answer the following questions to help us tailor our recommendations specifically for you.
          </p>
        </div>

        <h2 className="text-xl font-bold text-va-dark mb-4">Section 1: Demographics</h2>

        <p className="font-semibold text-va-dark mb-3">
          What is your gender? <span className="text-va-red">*</span>
        </p>
        <div className="space-y-2 mb-6">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => setGender(opt)}
              className={`w-full text-left px-4 py-3 rounded-lg border text-sm ${
                gender === opt ? "border-va-link bg-va-link/5 text-va-link font-semibold" : "border-va-border text-va-dark"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  gender === opt ? "border-va-link" : "border-va-border"
                }`}>
                  {gender === opt && <div className="w-2.5 h-2.5 rounded-full bg-va-link" />}
                </div>
                {opt}
              </div>
            </button>
          ))}
        </div>

        <p className="font-semibold text-va-dark mb-3">
          What is your ethnicity? <span className="text-va-red">*</span>
        </p>
        <div className="space-y-2 mb-6">
          {ethnicities.map((opt) => (
            <button
              key={opt}
              onClick={() => setEthnicity(opt)}
              className={`w-full text-left px-4 py-3 rounded-lg border text-sm ${
                ethnicity === opt ? "border-va-link bg-va-link/5 text-va-link font-semibold" : "border-va-border text-va-dark"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  ethnicity === opt ? "border-va-link" : "border-va-border"
                }`}>
                  {ethnicity === opt && <div className="w-2.5 h-2.5 rounded-full bg-va-link" />}
                </div>
                {opt}
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={() => alert("This is a mock — survey complete!")}
          className="w-full bg-va-link text-white py-3 rounded-md font-bold text-base mb-6"
        >
          Next
        </button>
      </div>
    </div>
  );
}
