import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Blocks, LayoutDashboard, FileText, Sparkles, FileCheck2,
  Wallet, Activity, BriefcaseBusiness, Settings, CircleHelp,
  ShieldCheck, CheckCircle2, X, Store, Users, FileSearch, Scale
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useInvoices } from '../../context/InvoiceContext';

export default function Sidebar({ open, setOpen }) {
  const { currentUser } = useAuth();
  const { invoices } = useInvoices();

  const awaitingCount = invoices.filter(i => i.status === 'Awaiting buyer').length;
  const verifiedCount = invoices.filter(i => i.status === 'Verified').length;

  // Role-based Nav Items
  const navConfig = {
    supplier: {
      workspace: [
        { label: 'Overview', to: '/supplier', icon: LayoutDashboard },
        { label: 'Invoices', to: '/supplier/invoices', icon: FileText, count: String(invoices.length) },
        { label: 'AI Verification', to: '/supplier/verification', icon: Sparkles },
        { label: 'Buyer Confirmations', to: '/supplier/confirmations', icon: FileCheck2, count: String(awaitingCount) },
        { label: 'Financing Marketplace', to: '/supplier/marketplace', icon: Store, count: String(verifiedCount) },
        { label: 'Financing History', to: '/supplier/history', icon: Activity },
      ],
      account: [
        { label: 'Business profile', to: '/supplier/profile', icon: BriefcaseBusiness },
        { label: 'Blockchain Activity', to: '/supplier/blockchain', icon: ShieldCheck },
        { label: 'Settings', to: '/supplier/settings', icon: Settings },
      ]
    },
    buyer: {
      workspace: [
        { label: 'Buyer Dashboard', to: '/buyer', icon: LayoutDashboard },
        { label: 'Pending Confirmations', to: '/buyer/confirmations', icon: FileCheck2, count: String(awaitingCount) },
        { label: 'Confirmation History', to: '/buyer/history', icon: FileText },
      ],
      account: [
        { label: 'Buyer Profile', to: '/buyer/profile', icon: BriefcaseBusiness },
        { label: 'Settings', to: '/buyer/settings', icon: Settings },
      ]
    },
    lender: {
      workspace: [
        { label: 'Lender Dashboard', to: '/lender', icon: LayoutDashboard },
        { label: 'Available Invoices', to: '/lender/marketplace', icon: Store, count: String(verifiedCount) },
        { label: 'Financed Portfolio', to: '/lender/portfolio', icon: Wallet },
        { label: 'Repayment Records', to: '/lender/repayments', icon: Activity },
      ],
      account: [
        { label: 'Lender Profile', to: '/lender/profile', icon: BriefcaseBusiness },
        { label: 'Settings', to: '/lender/settings', icon: Settings },
      ]
    },
    admin: {
      workspace: [
        { label: 'Admin Overview', to: '/admin', icon: LayoutDashboard },
        { label: 'User Directory', to: '/admin/users', icon: Users },
        { label: 'Invoice Monitoring', to: '/admin/invoices', icon: FileSearch },
        { label: 'Audit Trail', to: '/admin/audit', icon: Scale },
      ],
      account: [
        { label: 'Platform Controls', to: '/admin/settings', icon: Settings },
      ]
    }
  };

  const currentNav = navConfig[currentUser.role] || navConfig.supplier;

  return (
    <>
      {open && (
        <button
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[258px] flex-col border-r border-[#e7eee9] bg-white px-5 py-6 transition-transform lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-8 flex items-center justify-between px-1">
          <NavLink to="/" className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#153f2c] text-white">
              <Blocks size={19} />
            </div>
            <div>
              <div className="display text-[17px] font-extrabold tracking-tight text-[#17251e]">
                Trust<span className="text-[#25965a]">Invoice</span>
              </div>
              <div className="text-[9px] font-semibold uppercase tracking-[.19em] text-slate-400">
                Finance with confidence
              </div>
            </div>
          </NavLink>
          <button
            onClick={() => setOpen(false)}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Role Tag */}
        <div className="mb-4 rounded-xl bg-[#f5faf6] p-2.5 text-center text-xs font-bold text-[#17633b]">
          <span className="uppercase tracking-wider text-[10px] text-slate-400 block font-normal">Active Role</span>
          {currentUser.role.toUpperCase()} PORTAL
        </div>

        <div className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">
          Workspace
        </div>
        <nav className="space-y-1">
          {currentNav.workspace.map(({ label, to, icon: Icon, count }) => (
            <NavLink
              key={label}
              to={to}
              end={to === `/${currentUser.role}` || to === '/supplier' || to === '/buyer' || to === '/lender' || to === '/admin'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold transition ${
                  isActive
                    ? 'bg-[#eaf7ee] text-[#17633b]'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`
              }
            >
              <span className="flex items-center gap-3">
                <Icon size={17} strokeWidth={1.8} />
                {label}
              </span>
              {count && (
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] text-slate-500">
                  {count}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mb-2 mt-6 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">
          Account
        </div>
        <nav className="space-y-1">
          {currentNav.account.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={label}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition ${
                  isActive
                    ? 'bg-[#eaf7ee] text-[#17633b]'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Trust Promo Badge */}
        <div className="mt-auto rounded-2xl bg-[#143c2a] p-4 text-white">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
            <ShieldCheck size={18} />
          </div>
          <div className="display text-sm font-bold">Your invoices, protected.</div>
          <p className="mt-1.5 text-[11px] leading-5 text-white/65">
            Every verified invoice gets a tamper-evident record.
          </p>
          <div className="mt-4 flex items-center gap-1.5 text-[10px] font-semibold text-[#a7edbc]">
            <CheckCircle2 size={13} /> Trust layer active
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 px-2 text-[10px] text-slate-400">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          All systems operational
        </div>
      </aside>
    </>
  );
}
