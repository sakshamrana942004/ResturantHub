import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';

import LandingPage from './pages/LandingPage';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';

import DashboardOverview from './pages/admin/DashboardOverview';
import RestaurantSettings from './pages/admin/RestaurantSettings';
import CategoryManagement from './pages/admin/CategoryManagement';
import MenuManagement from './pages/admin/MenuManagement';
import AiMenuGenerator from './pages/admin/AiMenuGenerator';
import QrCodeGenerator from './pages/admin/QrCodeGenerator';
import OrderPipeline from './pages/admin/OrderPipeline';

import PublicStorefront from './pages/store/PublicStorefront';
import OrderTracker from './pages/store/OrderTracker';

function App() {
  return (
    <AuthProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 selection:bg-brand-500 selection:text-white font-sans transition-colors duration-200">
          <Routes>
            {/* Public Pages with Standard Header/Footer Layout */}
            <Route
              path="/"
              element={
                <>
                  <Navbar />
                  <main className="flex-grow"><LandingPage /></main>
                  <Footer />
                </>
              }
            />
            <Route
              path="/login"
              element={
                <>
                  <Navbar />
                  <main className="flex-grow"><Login /></main>
                  <Footer />
                </>
              }
            />
            <Route
              path="/register"
              element={
                <>
                  <Navbar />
                  <main className="flex-grow"><Register /></main>
                  <Footer />
                </>
              }
            />
            <Route
              path="/forgot-password"
              element={
                <>
                  <Navbar />
                  <main className="flex-grow"><ForgotPassword /></main>
                  <Footer />
                </>
              }
            />
            <Route
              path="/reset-password/:token"
              element={
                <>
                  <Navbar />
                  <main className="flex-grow"><ResetPassword /></main>
                  <Footer />
                </>
              }
            />

            {/* Public Digital QR Code Menu Website & Order Tracker */}
            <Route path="/r/:slug" element={<PublicStorefront />} />
            <Route path="/order-status/:id" element={<OrderTracker />} />

            {/* Admin Dashboard Protected Routes (Custom Layout with Sidebar) */}
            <Route
              path="/dashboard"
              element={<Navigate to="/admin/dashboard" replace />}
            />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['restaurant_owner', 'admin']}>
                  <DashboardOverview />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/analytics"
              element={
                <ProtectedRoute allowedRoles={['restaurant_owner', 'admin']}>
                  <DashboardOverview />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/settings"
              element={
                <ProtectedRoute allowedRoles={['restaurant_owner', 'admin']}>
                  <RestaurantSettings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/categories"
              element={
                <ProtectedRoute allowedRoles={['restaurant_owner', 'admin']}>
                  <CategoryManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/menu"
              element={
                <ProtectedRoute allowedRoles={['restaurant_owner', 'admin']}>
                  <MenuManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/ai-generator"
              element={
                <ProtectedRoute allowedRoles={['restaurant_owner', 'admin']}>
                  <AiMenuGenerator />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/qr-code"
              element={
                <ProtectedRoute allowedRoles={['restaurant_owner', 'admin']}>
                  <QrCodeGenerator />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/orders"
              element={
                <ProtectedRoute allowedRoles={['restaurant_owner', 'admin']}>
                  <OrderPipeline />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
