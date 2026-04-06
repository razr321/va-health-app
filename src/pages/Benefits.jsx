import CrisisLineBanner from "../components/CrisisLineBanner";
import ListRow from "../components/ListRow";

export default function Benefits() {
  return (
    <div className="bg-white">
      <div className="px-4 py-3 text-center">
        <span className="font-bold text-va-dark text-lg">VA</span>
      </div>
      <div className="px-4 mb-4">
        <CrisisLineBanner />
      </div>
      <h1 className="text-[28px] font-bold text-va-dark px-4 mb-2">Benefits</h1>
      <ListRow label="Claims" to="/benefits/claims" />
      <ListRow label="VA letters and documents" to="/benefits/letters" />
      <ListRow label="Disability rating" to="/benefits/disability-rating" />
    </div>
  );
}
