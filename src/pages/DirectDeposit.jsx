import { ChevronRight, Phone } from "lucide-react";
import BackHeader from "../components/BackHeader";

export default function DirectDeposit() {
  return (
    <div className="bg-white min-h-full">
      <BackHeader />
      <h1 className="text-[28px] font-bold text-va-dark px-4 mt-2 mb-2">Direct deposit</h1>
      <p className="text-base text-va-dark px-4 mb-6 leading-relaxed">
        Manage your direct deposit information for disability compensation, pension, and Post-9/11 GI
        Bill benefits. Any updates you make here will also update on VA.gov.
      </p>

      <div className="px-4">
        <h2 className="text-lg font-bold text-va-dark mb-3 border-b border-va-border pb-2">
          Direct deposit information
        </h2>
        <button
          onClick={() => alert("This is a mock")}
          className="w-full flex items-center justify-between py-3"
        >
          <div>
            <p className="font-bold text-va-dark text-base">Account</p>
            <p className="text-sm text-va-dark">JPMORGAN CHASE BANK, NA</p>
            <p className="text-sm text-va-dark">******7171</p>
            <p className="text-sm text-va-dark">Checking account</p>
          </div>
          <ChevronRight size={20} className="text-va-link shrink-0" />
        </button>
      </div>

      <div className="px-4 mt-6 border-t border-va-border pt-4">
        <p className="text-base text-va-dark leading-relaxed">
          <span className="font-bold">Note: </span>
          If you think you've been the victim of bank fraud, please call us. We're here Monday
          through Friday, 8:00 a.m. to 9:00 p.m. ET.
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
