import { Routes, Route } from 'react-router-dom';
import CryptoLandingPage from './Compnents/Cryptolandingpage';
import PackageDetail from './Compnents/PackageDetail';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import ProtectedRoute from './components/admin/ProtectedRoute';

import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import RiskDisclosure from './pages/RiskDisclosure';
import CookiePolicy from './pages/CookiePolicy';

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <Routes>
          <Route path="/" element={<CryptoLandingPage />} />
          <Route path="/package/:packageId" element={<PackageDetail />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route 
            path="/admin/dashboard" 
            element={
              <NotificationProvider>
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              </NotificationProvider>
            } 
          />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/risk-disclosure" element={<RiskDisclosure />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;