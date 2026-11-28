import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Blocks, ShieldCheck, Sparkles, Store, FileCheck2, ArrowRight,
  Lock, CheckCircle2, ChevronRight, Scale, TrendingUp, Users
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function LandingPage() {
  const { switchRole } = useAuth();

  return (
    <div className="min-h-screen bg-[#f3f7f5] text-[#17251e]">
      {/* Navigation */}
      <nav className="border-b border-[#e7eee9] bg-white sticky top-0 z-40">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#153f2c] text-white">
              <Blocks size={19} />
            </div>
            <div>
              <div className="display text-[18px] font-extrabold tracking-tight">
                Trust<span className="text-[#25965a]">Invoice</span>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600">
            <a href="#features" className="hover:text-[#17633b]">Features</a>
            <a href="#how-it-works" className="hover:text-[#17633b]">How It Works</a>
            <a href="#portals" className="hover:text-[#17633b]">User Portals</a>
          </div>

          <div className="flex items-center gap-3">
            <NavLink
              to="/supplier"
              className="rounded-xl bg-[#17633b] px-4 py-2 text-xs font-bold text-white hover:bg-[#124d2e] transition shadow-sm"
            >
              Launch Dashboard
            </NavLink>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto max-w-5xl px-6 pt-16 pb-14 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#eaf7ee] px-3 py-1 text-xs font-bold text-[#17633b] mb-4">
          <ShieldCheck size={14} /> AI Verification + On-Chain Duplicate Financing Prevention
        </div>

        <h1 className="display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#17251e] max-w-3xl mx-auto leading-tight">
          Unlock Unpaid Invoices with Verified Cryptographic Trust
        </h1>

        <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          TrustInvoice connects suppliers with institutional lenders through AI-assisted anomaly detection and a shared blockchain invoice registry to eliminate duplicate financing and accelerate working capital.
        </p>

        {/* Portal Shortcuts */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <NavLink
            to="/supplier"
            onClick={() => switchRole('supplier')}
            className="inline-flex items-center gap-2 rounded-xl bg-[#17633b] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#124d2e] transition shadow-md"
          >
            Enter as Supplier <ArrowRight size={14} />
          </NavLink>
          <NavLink
            to="/buyer"
            onClick={() => switchRole('buyer')}
            className="inline-flex items-center gap-2 rounded-xl bg-white border border-[#e7eee9] px-5 py-3 text-xs font-extrabold text-slate-800 hover:bg-slate-50 transition"
          >
            Buyer Portal
          </NavLink>
          <NavLink
            to="/lender"
            onClick={() => switchRole('lender')}
            className="inline-flex items-center gap-2 rounded-xl bg-white border border-[#e7eee9] px-5 py-3 text-xs font-extrabold text-slate-800 hover:bg-slate-50 transition"
          >
            Lender Marketplace
          </NavLink>
          <NavLink
            to="/admin"
            onClick={() => switchRole('admin')}
            className="inline-flex items-center gap-2 rounded-xl bg-white border border-[#e7eee9] px-5 py-3 text-xs font-extrabold text-slate-800 hover:bg-slate-50 transition"
          >
            Compliance & Admin
          </NavLink>
        </div>
      </section>

      {/* Core Workflow Pillars */}
      <section id="how-it-works" className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="display text-xl sm:text-2xl font-extrabold text-center text-[#17251e] mb-8">
          The 4-Step Trust Protocol
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-[#e8eee9] bg-white p-5 shadow-sm">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold mb-3">
              01
            </div>
            <h3 className="font-bold text-sm text-[#17251e]">Invoice Ingestion</h3>
            <p className="mt-1 text-xs text-slate-500 leading-normal">
              Supplier uploads PDF/image. System generates cryptographic SHA-256 hash.
            </p>
          </div>

          <div className="rounded-2xl border border-[#e8eee9] bg-white p-5 shadow-sm">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-blue-50 text-blue-700 text-xs font-bold mb-3">
              02
            </div>
            <h3 className="font-bold text-sm text-[#17251e]">AI Verification</h3>
            <p className="mt-1 text-xs text-slate-500 leading-normal">
              Anomalies, PO price matching, and collision checks generate a 0–100 risk score.
            </p>
          </div>

          <div className="rounded-2xl border border-[#e8eee9] bg-white p-5 shadow-sm">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-amber-50 text-amber-700 text-xs font-bold mb-3">
              03
            </div>
            <h3 className="font-bold text-sm text-[#17251e]">Buyer Confirmation</h3>
            <p className="mt-1 text-xs text-slate-500 leading-normal">
              Buyer independently certifies goods received and amount owed before financing.
            </p>
          </div>

          <div className="rounded-2xl border border-[#e8eee9] bg-white p-5 shadow-sm">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-[#eaf7ee] text-[#17633b] text-xs font-bold mb-3">
              04
            </div>
            <h3 className="font-bold text-sm text-[#17251e]">On-Chain Financing</h3>
            <p className="mt-1 text-xs text-slate-500 leading-normal">
              Registry locks the invoice to the lender, permanently blocking duplicate bids.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e8eee9] bg-white py-8 text-center text-xs text-slate-400">
        <div>TrustInvoice Network © 2026. Decentralized & AI-Assisted Working Capital Platform.</div>
      </footer>
    </div>
  );
}
