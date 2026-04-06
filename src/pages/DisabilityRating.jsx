import { ExternalLink } from "lucide-react";
import BackHeader from "../components/BackHeader";
import { individualRatings } from "../data/mockData";

export default function DisabilityRating() {
  return (
    <div className="bg-white min-h-full">
      <BackHeader title="Disability rating" />
      <div className="px-4 mt-4">
        <h2 className="text-lg font-bold text-va-dark mb-2">Combined disability rating</h2>
        <div className="border-b border-va-border pb-4 mb-4">
          <p className="text-3xl font-bold text-va-dark mb-2">50%</p>
          <p className="text-sm text-va-dark leading-relaxed">
            This rating doesn't include any disabilities for your claims that are still in process.
            You can check the status of your disability claims or appeals with the Claim Status tool.
          </p>
        </div>

        <h2 className="text-lg font-bold text-va-dark mb-3">Individual ratings</h2>
        {individualRatings.map((r, i) => (
          <div key={i} className="border-b border-va-border pb-4 mb-4">
            {r.rating && (
              <p className="text-xl font-bold text-va-dark">{r.rating}</p>
            )}
            <p className="text-base text-va-dark">{r.condition}</p>
            <p className="text-sm text-va-secondary">
              Service-connected disability? {r.connected ? "Yes" : "No"}
            </p>
            {r.date && (
              <p className="text-sm text-va-secondary">Effective date: {r.date}</p>
            )}
          </div>
        ))}
      </div>

      <div className="bg-va-light px-4 py-6">
        <h3 className="text-lg font-bold text-va-dark mb-2">Learn about VA disability ratings</h3>
        <p className="text-sm text-va-dark mb-3">
          To learn how we determined your combined disability rating, use our disability rating
          calculator and ratings table.
        </p>
        <button
          onClick={() => alert("This is a mock")}
          className="flex items-center gap-1 text-va-link font-semibold"
        >
          <ExternalLink size={16} />
          About VA disability ratings
        </button>
      </div>
    </div>
  );
}
