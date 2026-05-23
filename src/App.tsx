import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { PatientDashboard } from './pages/PatientDashboard';
import { DoctorDashboard } from './pages/DoctorDashboard';
import { InsuranceDashboard } from './pages/InsuranceDashboard';
import { PatientsPage } from './pages/PatientsPage';
import { PriorAuthPage } from './pages/PriorAuthPage';
import { ClaimsPage } from './pages/ClaimsPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { MockEHRPage } from './pages/MockEHRPage';
import { CoderCockpit } from './pages/CoderCockpit';
import { AuthPacketBuilder } from './pages/AuthPacketBuilder';
import { PharmacyDashboard } from './pages/PharmacyDashboard';
import { AppProvider, useApp } from './context/AppContext';

function AppContent() {
  const { currentRole, setCurrentRole } = useApp();

  const renderDashboard = () => {
    switch (currentRole) {
      case 'patient':
        return <PatientDashboard />;
      case 'doctor':
        return <DoctorDashboard />;
      case 'insurance':
        return <InsuranceDashboard />;
      case 'pharmacy':
        return <PharmacyDashboard />;
      default:
        return <PatientDashboard />;
    }
  };

  return (
    <Router>
      <Layout currentRole={currentRole} onRoleChange={setCurrentRole}>
        <Routes>
          <Route path="/" element={renderDashboard()} />

          {/* Core Pages */}
          <Route path="/patients" element={<PatientsPage />} />
          <Route path="/prior-auth" element={<PriorAuthPage />} />
          <Route path="/claims" element={<ClaimsPage />} />
          <Route path="/documents" element={<DocumentsPage />} />

          {/* Strategic Product Mocks */}
          <Route path="/prescribe-engine" element={<AuthPacketBuilder />} />
          <Route path="/coder-cockpit" element={<CoderCockpit />} />

          {/* Simulation Route - The "Boring" Host */}
          <Route path="/ehr" element={<MockEHRPage />} />

          <Route path="*" element={<div className="p-4 text-gray-500">Page not found</div>} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
