import { HashRouter as BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import VeteranStatusCard from "./pages/VeteranStatusCard";
import Health from "./pages/Health";
import Appointments from "./pages/Appointments";
import Messages from "./pages/Messages";
import Vaccines from "./pages/Vaccines";
import Benefits from "./pages/Benefits";
import ClaimsHistory from "./pages/ClaimsHistory";
import ClaimLetters from "./pages/ClaimLetters";
import DisabilityRating from "./pages/DisabilityRating";
import Payments from "./pages/Payments";
import PaymentHistory from "./pages/PaymentHistory";
import DirectDeposit from "./pages/DirectDeposit";
// Kantara-integrated screens
import HealthPlan from "./pages/HealthPlan";
import Medications from "./pages/Medications";
import CareTeam from "./pages/CareTeam";
import LabResults from "./pages/LabResults";
import HealthDevices from "./pages/HealthDevices";
import HealthSurveys from "./pages/HealthSurveys";
import SurveyFlow from "./pages/SurveyFlow";
import Environment from "./pages/Environment";
import AIAdvisor from "./pages/AIAdvisor";
import MedicalHistory from "./pages/MedicalHistory";
import Documents from "./pages/Documents";
import DocumentDetails from "./pages/DocumentDetails";
import HealthNotes from "./pages/HealthNotes";
import VitalSigns from "./pages/VitalSigns";
import Insurance from "./pages/Insurance";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/veteran-card" element={<VeteranStatusCard />} />
          <Route path="/health" element={<Health />} />
          <Route path="/health/appointments" element={<Appointments />} />
          <Route path="/health/messages" element={<Messages />} />
          <Route path="/health/vaccines" element={<Vaccines />} />
          {/* Kantara Health Intelligence */}
          <Route path="/health/plan" element={<HealthPlan />} />
          <Route path="/health/medications" element={<Medications />} />
          <Route path="/health/care-team" element={<CareTeam />} />
          <Route path="/health/labs" element={<LabResults />} />
          <Route path="/health/devices" element={<HealthDevices />} />
          <Route path="/health/surveys" element={<HealthSurveys />} />
          <Route path="/health/surveys/take" element={<SurveyFlow />} />
          <Route path="/health/environment" element={<Environment />} />
          <Route path="/health/ai-advisor" element={<AIAdvisor />} />
          {/* My Records */}
          <Route path="/health/medical-history" element={<MedicalHistory />} />
          <Route path="/health/documents" element={<Documents />} />
          <Route path="/health/documents/:id" element={<DocumentDetails />} />
          <Route path="/health/notes" element={<HealthNotes />} />
          <Route path="/health/vitals" element={<VitalSigns />} />
          <Route path="/health/insurance" element={<Insurance />} />
          {/* Benefits & Payments (unchanged) */}
          <Route path="/benefits" element={<Benefits />} />
          <Route path="/benefits/claims" element={<ClaimsHistory />} />
          <Route path="/benefits/letters" element={<ClaimLetters />} />
          <Route path="/benefits/disability-rating" element={<DisabilityRating />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/payments/history" element={<PaymentHistory />} />
          <Route path="/payments/direct-deposit" element={<DirectDeposit />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
