import { Heart, PlusCircle, Star, FlaskConical, Link2, ClipboardList, Leaf, MessageCircle } from "lucide-react";
import CrisisLineBanner from "../components/CrisisLineBanner";
import ListRow from "../components/ListRow";
import TileCard from "../components/TileCard";

export default function Health() {
  return (
    <div className="bg-white">
      <div className="px-4 py-3 text-center">
        <span className="font-bold text-va-dark text-lg">VA</span>
      </div>
      <div className="px-4 mb-4">
        <CrisisLineBanner />
      </div>
      <h1 className="text-[28px] font-bold text-va-dark px-4 mb-2">Health</h1>

      {/* Section A: VA Health Services */}
      <ListRow label="Appointments" to="/health/appointments" />
      <ListRow label="Messages" to="/health/messages" />

      {/* Section B: Health Intelligence Grid */}
      <div className="px-4 mt-6 mb-4">
        <div className="flex items-baseline gap-2">
          <h2 className="text-xl font-bold text-va-dark">Health Intelligence</h2>
          <span className="text-xs text-va-secondary">Powered by Kantara</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 px-4 mb-6">
        <TileCard icon={Heart} iconColor="#0071BB" title="Health Plan" description="View your health plan and goals" to="/health/plan" />
        <TileCard icon={PlusCircle} iconColor="#2E8540" title="Medications" description="Track current and past medications" to="/health/medications" />
        <TileCard icon={Star} iconColor="#0D9488" title="Care Team" description="View doctors and caregivers" to="/health/care-team" />
        <TileCard icon={FlaskConical} iconColor="#7C5CFC" title="Lab Results" description="View your test results" to="/health/labs" />
        <TileCard icon={Link2} iconColor="#06B6D4" title="Devices" description="Connect and sync health devices" to="/health/devices" />
        <TileCard icon={ClipboardList} iconColor="#EA580C" title="Surveys" description="Health assessments and surveys" to="/health/surveys" />
        <TileCard icon={Leaf} iconColor="#2E8540" title="Environment" description="Environmental health factors" to="/health/environment" />
        <TileCard icon={MessageCircle} iconColor="#0071BB" title="AI Advisor" description="Ask about your health data" to="/health/ai-advisor" highlight />
      </div>

      {/* Section C: My Records */}
      <div className="px-4 mb-2">
        <h2 className="text-xl font-bold text-va-dark">My Records</h2>
      </div>
      <ListRow label="Medical History" to="/health/medical-history" />
      <ListRow label="Vaccines" to="/health/vaccines" />
      <ListRow label="Documents" to="/health/documents" />
      <ListRow label="Health Notes" to="/health/notes" />
      <ListRow label="Vital Signs" to="/health/vitals" />
      <ListRow label="Insurance" to="/health/insurance" />

      <div className="px-4 py-4">
        <button onClick={() => alert("This is a mock")} className="text-va-link font-semibold text-base">
          Review your travel claims
        </button>
      </div>
    </div>
  );
}
