import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { InvoiceProvider } from './context/InvoiceContext';
import DashboardLayout from './components/layout/DashboardLayout';

// Pages
import LandingPage from './pages/public/LandingPage';
import SupplierDashboard from './pages/supplier/SupplierDashboard';
import MyInvoices from './pages/supplier/MyInvoices';
import InvoiceDetailsPage from './pages/supplier/InvoiceDetailsPage';
import AiVerificationPage from './pages/supplier/AiVerificationPage';
import FinancingMarketplacePage from './pages/supplier/FinancingMarketplacePage';
import BlockchainTransactionsPage from './pages/supplier/BlockchainTransactionsPage';

import BuyerDashboard from './pages/buyer/BuyerDashboard';
import LenderDashboard from './pages/lender/LenderDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';

export default function App() {
  return (
    <AuthProvider>
      <InvoiceProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Landing Page */}
            <Route path="/" element={<LandingPage />} />

            {/* Supplier Portal Routes */}
            <Route
              path="/supplier"
              element={
                <DashboardLayout title="Supplier overview" subtitle="Overview">
                  <SupplierDashboard />
                </DashboardLayout>
              }
            />
            <Route
              path="/supplier/invoices"
              element={
                <DashboardLayout title="My Invoices" subtitle="Invoices">
                  <MyInvoices />
                </DashboardLayout>
              }
            />
            <Route
              path="/supplier/invoices/:id"
              element={
                <DashboardLayout title="Invoice Record" subtitle="Details">
                  <InvoiceDetailsPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/supplier/verification"
              element={
                <DashboardLayout title="AI Verification Reports" subtitle="AI Verification">
                  <AiVerificationPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/supplier/confirmations"
              element={
                <DashboardLayout title="Buyer Confirmation Pipeline" subtitle="Confirmations">
                  <MyInvoices />
                </DashboardLayout>
              }
            />
            <Route
              path="/supplier/marketplace"
              element={
                <DashboardLayout title="Financing Marketplace" subtitle="Offers">
                  <FinancingMarketplacePage />
                </DashboardLayout>
              }
            />
            <Route
              path="/supplier/history"
              element={
                <DashboardLayout title="Financing & Settlement History" subtitle="History">
                  <FinancingMarketplacePage />
                </DashboardLayout>
              }
            />
            <Route
              path="/supplier/blockchain"
              element={
                <DashboardLayout title="Blockchain Transaction Log" subtitle="Registry">
                  <BlockchainTransactionsPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/supplier/profile"
              element={
                <DashboardLayout title="Business Profile" subtitle="Profile">
                  <BlockchainTransactionsPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/supplier/settings"
              element={
                <DashboardLayout title="Settings & Security" subtitle="Settings">
                  <SupplierDashboard />
                </DashboardLayout>
              }
            />

            {/* Buyer Portal Routes */}
            <Route
              path="/buyer"
              element={
                <DashboardLayout title="Buyer Procurement Dashboard" subtitle="Overview">
                  <BuyerDashboard />
                </DashboardLayout>
              }
            />
            <Route
              path="/buyer/confirmations"
              element={
                <DashboardLayout title="Pending Invoices for Confirmation" subtitle="Confirmations">
                  <BuyerDashboard />
                </DashboardLayout>
              }
            />
            <Route
              path="/buyer/history"
              element={
                <DashboardLayout title="Buyer Confirmation History" subtitle="History">
                  <BuyerDashboard />
                </DashboardLayout>
              }
            />
            <Route
              path="/buyer/profile"
              element={
                <DashboardLayout title="Buyer Organization Profile" subtitle="Profile">
                  <BuyerDashboard />
                </DashboardLayout>
              }
            />
            <Route
              path="/buyer/settings"
              element={
                <DashboardLayout title="Buyer Preferences" subtitle="Settings">
                  <BuyerDashboard />
                </DashboardLayout>
              }
            />

            {/* Lender Portal Routes */}
            <Route
              path="/lender"
              element={
                <DashboardLayout title="Lender Liquidity Dashboard" subtitle="Overview">
                  <LenderDashboard />
                </DashboardLayout>
              }
            />
            <Route
              path="/lender/marketplace"
              element={
                <DashboardLayout title="Verified Invoices Marketplace" subtitle="Available Invoices">
                  <LenderDashboard />
                </DashboardLayout>
              }
            />
            <Route
              path="/lender/portfolio"
              element={
                <DashboardLayout title="Financed Invoice Portfolio" subtitle="Portfolio">
                  <LenderDashboard />
                </DashboardLayout>
              }
            />
            <Route
              path="/lender/repayments"
              element={
                <DashboardLayout title="Settlement & Repayment Tracking" subtitle="Repayments">
                  <LenderDashboard />
                </DashboardLayout>
              }
            />
            <Route
              path="/lender/profile"
              element={
                <DashboardLayout title="Lender Institutional Profile" subtitle="Profile">
                  <LenderDashboard />
                </DashboardLayout>
              }
            />
            <Route
              path="/lender/settings"
              element={
                <DashboardLayout title="Lender Settings" subtitle="Settings">
                  <LenderDashboard />
                </DashboardLayout>
              }
            />

            {/* Admin Portal Routes */}
            <Route
              path="/admin"
              element={
                <DashboardLayout title="Platform Administration" subtitle="Overview">
                  <AdminDashboard />
                </DashboardLayout>
              }
            />
            <Route
              path="/admin/users"
              element={
                <DashboardLayout title="User & Business Directory" subtitle="Users">
                  <AdminDashboard />
                </DashboardLayout>
              }
            />
            <Route
              path="/admin/invoices"
              element={
                <DashboardLayout title="All Network Invoices" subtitle="Invoices">
                  <AdminDashboard />
                </DashboardLayout>
              }
            />
            <Route
              path="/admin/audit"
              element={
                <DashboardLayout title="System Audit Logs" subtitle="Audit">
                  <AdminDashboard />
                </DashboardLayout>
              }
            />
            <Route
              path="/admin/settings"
              element={
                <DashboardLayout title="Network Controls & Thresholds" subtitle="Settings">
                  <AdminDashboard />
                </DashboardLayout>
              }
            />

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/supplier" replace />} />
          </Routes>
        </BrowserRouter>
      </InvoiceProvider>
    </AuthProvider>
  );
}
