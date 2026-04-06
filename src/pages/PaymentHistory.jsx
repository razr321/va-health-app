import { ChevronRight } from "lucide-react";
import BackHeader from "../components/BackHeader";
import { payments } from "../data/mockData";

export default function PaymentHistory() {
  return (
    <div className="bg-white min-h-full">
      <BackHeader />
      <h1 className="text-[28px] font-bold text-va-dark px-4 mt-2 mb-2">History</h1>
      <div className="px-4 mb-4">
        <button onClick={() => alert("This is a mock")} className="text-va-link font-semibold text-base mb-4 block">
          What if I'm missing a payment?
        </button>
        <div className="mb-4">
          <label className="text-sm text-va-dark block mb-1">Select a year</label>
          <div className="border border-va-border rounded-md px-3 py-2 text-base text-va-dark inline-flex items-center gap-2">
            2026
            <span className="text-va-secondary text-xs">&#9650;&#9660;</span>
          </div>
        </div>

        {payments.map((p, i) => (
          <button
            key={i}
            onClick={() => alert("This is a mock")}
            className="w-full text-left border-b border-va-border pb-4 mb-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-va-dark text-base">{p.date}</p>
                  <p className="font-bold text-va-dark text-base">{p.amount}</p>
                </div>
                <p className="text-sm text-va-secondary mt-0.5">Compensation &amp; Pension - Recurring</p>
                <p className="text-sm text-va-dark">{p.amount}</p>
              </div>
              <ChevronRight size={20} className="text-va-link shrink-0 mt-1 ml-2" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
