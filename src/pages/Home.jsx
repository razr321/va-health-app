import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CircleUser, ChevronRight, CircleArrowRight, ExternalLink } from "lucide-react";
import CrisisLineBanner from "../components/CrisisLineBanner";
import ShowHideButton from "../components/ShowHideButton";

export default function Home() {
  const navigate = useNavigate();
  const [showRating, setShowRating] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="w-16" />
        <span className="font-bold text-va-dark text-lg">VA</span>
        <button
          onClick={() => alert("This is a mock")}
          className="flex flex-col items-center text-va-link"
        >
          <CircleUser size={24} />
          <span className="text-xs font-semibold">Profile</span>
        </button>
      </div>

      <div className="px-4 pb-6">
        <CrisisLineBanner />

        {/* Activity */}
        <h2 className="text-xl font-bold text-va-dark mt-6 mb-3">Activity</h2>
        <div className="bg-va-dark rounded-lg p-4">
          <p className="text-white font-bold text-base mb-2">Past appointments</p>
          <button
            onClick={() => navigate("/health/appointments")}
            className="flex items-center justify-between w-full"
          >
            <span className="text-white text-sm">
              1 eligible for travel reimbursement
            </span>
            <CircleArrowRight size={24} className="text-va-link shrink-0" fill="#0071BB" stroke="white" />
          </button>
        </div>

        {/* About You */}
        <h2 className="text-xl font-bold text-va-dark mt-6 mb-3">About you</h2>
        <button
          onClick={() => navigate("/veteran-card")}
          className="w-full bg-white border border-va-border rounded-lg p-4 flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-full bg-va-blue flex items-center justify-center text-white text-xs font-bold shrink-0">
            USMC
          </div>
          <div className="flex-1 text-left">
            <p className="font-bold text-va-dark text-base">United States Marine Corps</p>
            <p className="text-sm text-va-secondary">Veteran Status Card</p>
          </div>
          <ChevronRight size={20} className="text-va-secondary shrink-0" />
        </button>

        {/* Disability Rating */}
        <h2 className="text-xl font-bold text-va-dark mt-6 mb-2">Disability rating</h2>
        {showRating ? (
          <p className="text-2xl font-bold text-va-dark">50%</p>
        ) : (
          <>
            <p className="text-2xl font-bold text-va-dark tracking-wider">
              {'●'.repeat(5)}%
            </p>
            <p className="text-va-secondary text-sm tracking-wider">
              {'●'.repeat(20)}
            </p>
          </>
        )}
        <ShowHideButton shown={showRating} onToggle={() => setShowRating(!showRating)} />

        {/* Latest Payment */}
        <h2 className="text-xl font-bold text-va-dark mt-6 mb-2">Latest payment</h2>
        {showPayment ? (
          <>
            <p className="text-2xl font-bold text-va-dark">$1,095.90</p>
            <p className="text-sm text-va-secondary">April 1, 2026</p>
          </>
        ) : (
          <>
            <p className="text-2xl font-bold text-va-dark tracking-wider">
              ${'●'.repeat(10)}
            </p>
            <p className="text-va-secondary text-sm tracking-wider">
              {'●'.repeat(20)}
            </p>
          </>
        )}
        <ShowHideButton shown={showPayment} onToggle={() => setShowPayment(!showPayment)} />
        <button
          onClick={() => navigate("/payments")}
          className="w-full border-2 border-va-link text-va-link text-center py-3 rounded-md font-bold text-base mt-2"
        >
          See details
        </button>
      </div>

      {/* VA Resources */}
      <div className="bg-va-light px-4 py-6">
        <h2 className="text-xl font-bold text-va-dark mb-3">VA resources</h2>
        <div className="bg-white rounded-lg overflow-hidden">
          <button
            onClick={() => alert("This is a mock")}
            className="w-full flex items-center justify-between p-4 border-b border-va-border"
          >
            <span className="text-base text-va-dark">Contact us</span>
            <ChevronRight size={20} className="text-va-link" />
          </button>
          <button
            onClick={() => alert("This is a mock")}
            className="w-full flex items-center justify-between p-4"
          >
            <span className="text-base text-va-dark">Find a VA location</span>
            <ChevronRight size={20} className="text-va-link" />
          </button>
        </div>
        <button
          onClick={() => alert("This is a mock")}
          className="flex items-center gap-1 text-va-link font-semibold mt-4"
        >
          Learn about PACT Act on VA.gov
          <ExternalLink size={16} />
        </button>
      </div>
    </div>
  );
}
