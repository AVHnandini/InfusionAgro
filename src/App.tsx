import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import HomePage from './pages/HomePage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import FarmerDashboard from './pages/farmer/FarmerDashboard';
import FertilizerPage from './pages/farmer/FertilizerPage';
import MarketPrice from './pages/farmer/MarketPrice';
import CustomerDashboard from './pages/customer/CustomerDashboard';
import CropPrediction from './pages/farmer/CropPrediction';
import InventoryManagement from './pages/farmer/InventoryManagement';
import Cart from './pages/customer/Cart';
import BluetoothIoT from './components/BluetoothIoT';
import LoadingSpinner from './components/ui/LoadingSpinner';
import VoiceInterface from './components/VoiceInterface';
import { Mic } from 'lucide-react';
import React from 'react';
import OrdersPage from './pages/customer/OrdersPage';
import GovernmentSchemes from './pages/farmer/GovernmentSchemes';

function App() {
  const [showVoice, setShowVoice] = React.useState(false);
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-green-900 text-gray-900 dark:text-white relative">
            <AppRoutes />
            {/* Floating Voice Assistant Icon */}
            <button
              className="fixed bottom-6 right-6 z-50 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-lg p-4 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-green-400"
              onClick={() => setShowVoice((v) => !v)}
              aria-label="Open Voice Assistant"
            >
              <Mic className="w-7 h-7" />
            </button>
            {showVoice && (
              <div className="fixed bottom-24 right-6 z-50 w-80 max-w-full">
                <VoiceInterface />
              </div>
            )}
          </div>
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const role = user?.user_metadata?.role; // 👈 get role directly from metadata

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Farmer Routes */}
      <Route
        path="/farmer/*"
        element={
          user && role === 'farmer' ? <FarmerRoutes /> : <Navigate to="/login" />
        }
      />

      {/* Customer Routes */}
      <Route
        path="/customer/*"
        element={
          user && role === 'customer' ? (
            <CustomerRoutes />
          ) : (
            <Navigate to="/login" />
          )
        }
      />
    </Routes>
  );
}

function FarmerRoutes() {
  return (
    <Routes>
      <Route path="dashboard" element={<FarmerDashboard />} />
      <Route path="crop-prediction" element={<CropPrediction />} />
      <Route path="inventory" element={<InventoryManagement />} />
      <Route path="bluetooth-iot" element={<BluetoothIoT />} />
      <Route path="fertilizers" element={<FertilizerPage />} />
  <Route path="market-price" element={<MarketPrice />} />
  <Route path="government-schemes" element={<GovernmentSchemes />} />
     
    </Routes>
  );
}

function CustomerRoutes() {
  return (
    <Routes>
      <Route path="dashboard" element={<CustomerDashboard />} />
      <Route path="cart" element={<Cart />} />
      <Route path="orders" element={<OrdersPage />} />
    </Routes>
  );
}

export default App;
