import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { PatientDashboard } from './pages/PatientDashboard';
import { DoctorDashboard } from './pages/DoctorDashboard';
import { InsuranceDashboard } from './pages/InsuranceDashboard';
import { BillingPage } from './pages/BillingPage';
import { ReferralsPage } from './pages/ReferralsPage';
import { CareGapsPage } from './pages/CareGapsPage';
import { EligibilityPage } from './pages/EligibilityPage';
import { PatientsPage } from './pages/PatientsPage';
import { PriorAuthPage } from './pages/PriorAuthPage';
import { ClaimsPage } from './pages/ClaimsPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { MockEHRPage } from './pages/MockEHRPage';
import { AppProvider } from './context/AppContext';

type Role = 'patient' | 'doctor' | 'insurance';

function App() {
  const [currentRole, setCurrentRole] = useState<Role>('patient');

  const renderDashboard = () => {
    switch (currentRole) {
      case 'patient':
        return <PatientDashboard />;
      case 'doctor':
        return <DoctorDashboard />;
      case 'insurance':
        return <InsuranceDashboard />;
      default:
        return <PatientDashboard />;
    }
  };

  return (
    <AppProvider>
      <Router>
        <Layout currentRole={currentRole} onRoleChange={setCurrentRole}>
          <Routes>
            <Route path="/" element={renderDashboard()} />
            <Route path="/billing" element={<BillingPage />} />
            <Route path="/referrals" element={<ReferralsPage />} />
            <Route path="/care-gaps" element={<CareGapsPage />} />
            <Route path="/eligibility" element={<EligibilityPage />} />

            {/* Core Pages */}
            <Route path="/patients" element={<PatientsPage />} />
            <Route path="/prior-auth" element={<PriorAuthPage />} />
            <Route path="/claims" element={<ClaimsPage />} />
            <Route path="/documents" element={<DocumentsPage />} />

            {/* Simulation Route - The "Boring" Host */}
            <Route path="/ehr" element={<MockEHRPage />} />

            <Route path="*" element={<div className="p-4 text-gray-500">Page not found</div>} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

export default App;
