// src/App.js - Main Application Component
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthContext, { AuthProvider } from './context/AuthContext';
import Homepage from './components/pages/Homepage';
import About from './components/pages/About';
import Contact from './components/pages/Contact';
import AITools from './components/pages/AITools';
import Register from './components/pages/Register';
import Login from './components/auth/Login';
import FarmerDashboard from './components/dashboards/FarmerDashboard';
import LandOwnerDashboard from './components/dashboards/LandOwnerDashboard';
import MachineOwnerDashboard from './components/dashboards/MachineOwnerDashboard';
import SellerDashboard from './components/dashboards/SellerDashboard';
import LoadingSpinner from './components/common/LoadingSpinner';
import BrowseLands from './components/features/farmer/BrowseLands';
import BrowseMachines from './components/features/farmer/BrowseMachines';
import Marketplace from './components/features/farmer/Marketplace';
import MyOrders from './components/features/farmer/MyOrders';
import MyLandRequests from './components/features/farmer/MyLandRequests';
import MyMachineRequests from './components/features/farmer/MyMachineRequests';
import CropRequests from './components/features/farmer/CropRequests';
import DiseaseDiagnosis from './components/features/farmer/DiseaseDiagnosis';
import CropGuide from './components/features/farmer/CropGuide';
import MyLands from './components/features/landowner/MyLands';
import LandRequests from './components/features/landowner/LandRequests';
import MyCrops from './components/features/MyCrops';
import CropMarketplace from './components/features/CropMarketplace';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { isAuthenticated, user, loading } = React.useContext(AuthContext);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

const AppContent = () => {
  const { loading } = React.useContext(AuthContext);

  if (loading) {
    return <LoadingSpinner />;
  }

  return <AppRoutes />;
};

// Main App Routes
const AppRoutes = () => {
  const { isAuthenticated, user, loading } = React.useContext(AuthContext);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Homepage />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/ai-tools" element={<AITools />} />
      <Route path="/register" element={<Register />} />
      <Route 
        path="/login" 
        element={isAuthenticated ? <Navigate to={`/${user.role.replace('_', '-')}/dashboard`} /> : <Login />} 
      />

      {/* Dashboard Routes */}
      <Route 
        path="/farmer" 
        element={<Navigate to="/farmer/dashboard" replace />}
      />
      <Route 
        path="/farmer/dashboard" 
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <FarmerDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/farmer/browse-lands" 
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <BrowseLands />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/farmer/browse-machines" 
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <BrowseMachines />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/farmer/marketplace" 
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <Marketplace />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/farmer/my-crops" 
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <MyCrops />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/farmer/crop-marketplace" 
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <CropMarketplace />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/farmer/my-orders" 
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <MyOrders />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/farmer/land-requests" 
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <MyLandRequests />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/farmer/machine-requests" 
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <MyMachineRequests />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/farmer/crop-requests" 
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <CropRequests />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/farmer/disease-diagnosis" 
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <DiseaseDiagnosis />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/farmer/crop-guide" 
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <CropGuide />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/land-owner/dashboard" 
        element={
          <ProtectedRoute allowedRoles={['land_owner']}>
            <LandOwnerDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/land-owner/my-lands" 
        element={
          <ProtectedRoute allowedRoles={['land_owner']}>
            <MyLands />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/land-owner/requests" 
        element={
          <ProtectedRoute allowedRoles={['land_owner']}>
            <LandRequests />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/machine-owner/dashboard" 
        element={
          <ProtectedRoute allowedRoles={['machine_owner']}>
            <MachineOwnerDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/seller/dashboard" 
        element={
          <ProtectedRoute allowedRoles={['seller']}>
            <SellerDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/seller/crop-marketplace" 
        element={
          <ProtectedRoute allowedRoles={['seller']}>
            <CropMarketplace />
          </ProtectedRoute>
        } 
      />

      {/* Default Redirects - Remove the auto-redirect, show homepage */}
      
      {/* Unauthorized Page */}
      <Route 
        path="/unauthorized" 
        element={
          <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">403</h1>
              <p className="text-gray-600 mb-4">You don't have permission to access this page.</p>
              <button 
                onClick={() => window.history.back()}
                className="btn-primary"
              >
                Go Back
              </button>
            </div>
          </div>
        } 
      />

      {/* 404 Page */}
      <Route 
        path="*" 
        element={
          <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
              <p className="text-gray-600 mb-4">Page not found.</p>
              <button 
                onClick={() => window.history.back()}
                className="btn-primary"
              >
                Go Back
              </button>
            </div>
          </div>
        } 
      />
    </Routes>
  );
};

function App() {
  useEffect(() => {
    // Clear local storage on every application load to ensure a clean state
    localStorage.clear();
  }, []);

  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
