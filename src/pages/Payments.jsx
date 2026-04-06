import CrisisLineBanner from "../components/CrisisLineBanner";
import ListRow from "../components/ListRow";

export default function Payments() {
  return (
    <div className="bg-white">
      <div className="px-4 py-3 text-center">
        <span className="font-bold text-va-dark text-lg">VA</span>
      </div>
      <div className="px-4 mb-4">
        <CrisisLineBanner />
      </div>
      <h1 className="text-[28px] font-bold text-va-dark px-4 mb-2">Payments</h1>
      <ListRow label="VA payment history" to="/payments/history" />
      <ListRow label="Direct deposit information" to="/payments/direct-deposit" />
      <div className="px-4 py-4">
        <button onClick={() => alert("This is a mock")} className="text-va-link font-semibold text-base">
          Review your travel claims
        </button>
      </div>
    </div>
  );
}
