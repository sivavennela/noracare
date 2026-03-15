import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import PatientsPage from "./pages/PatientsPage";
import PatientDetailsPage from "./pages/PatientDetailsPage";
import RegisterPatientPage from "./pages/RegisterPatientPage";
import ConsultationPage from "./pages/ConsultationPage";
import ConsultationRoom from "./pages/ConsultationRoom";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/patients" element={<PatientsPage />} />
        <Route path="/patients/:id" element={<PatientDetailsPage />} />
        <Route path="/register" element={<RegisterPatientPage />} />
        <Route path="/consultation" element={<ConsultationPage />} />
        <Route path="/consultation-room" element={<ConsultationRoom />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;