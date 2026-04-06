import { useNavigate } from "react-router-dom";
import { Phone } from "lucide-react";
import { veteranInfo } from "../data/mockData";

export default function VeteranStatusCard() {
  const navigate = useNavigate();
  return (
    <div className="bg-white min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-va-border">
        <div className="w-12" />
        <span className="font-semibold text-va-dark text-base">Veteran Status Card</span>
        <button onClick={() => navigate(-1)} className="text-va-link font-semibold text-base">
          Close
        </button>
      </div>

      <div className="px-4 py-6">
        {/* Card */}
        <div className="bg-gradient-to-br from-va-blue to-[#00264d] rounded-xl p-5 text-white relative overflow-hidden">
          <div className="absolute right-3 top-3 opacity-20">
            <svg width="60" height="60" viewBox="0 0 60 60">
              <circle cx="30" cy="30" r="28" fill="none" stroke="white" strokeWidth="2"/>
              <text x="30" y="35" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">VA</text>
            </svg>
          </div>
          <p className="text-sm font-bold mb-3 opacity-90">Veteran Status Card</p>
          <div className="space-y-2.5">
            <div>
              <p className="text-xs font-bold opacity-80">Name</p>
              <p className="text-base font-semibold">{veteranInfo.name}</p>
            </div>
            <div>
              <p className="text-xs font-bold opacity-80">Latest period of service</p>
              <p className="text-sm">{veteranInfo.branch} &bull; {veteranInfo.serviceYears}</p>
            </div>
            <div>
              <p className="text-xs font-bold opacity-80">DoD ID number</p>
              <p className="text-sm">{veteranInfo.dodId}</p>
            </div>
            <div>
              <p className="text-xs font-bold opacity-80">Disability rating</p>
              <p className="text-sm">{veteranInfo.disabilityRating}</p>
            </div>
          </div>
          <p className="text-xs opacity-70 mt-4">
            This card doesn't entitle you to any VA benefits.
          </p>
        </div>

        {/* About */}
        <h3 className="text-lg font-bold text-va-dark mt-6 mb-2">About this card</h3>
        <p className="text-base text-va-dark leading-relaxed">
          You can use this card to prove you served in the United States Uniformed Services.
        </p>

        <h3 className="text-lg font-bold text-va-dark mt-6 mb-2">Need to fix an error?</h3>
        <p className="text-base text-va-dark leading-relaxed">
          To fix an error in your disability rating, call the VA benefits hotline.
        </p>
        <button
          onClick={() => alert("This is a mock")}
          className="flex items-center gap-2 text-va-link font-semibold mt-3"
        >
          <Phone size={16} />
          800-827-1000
        </button>
      </div>
    </div>
  );
}
