import React, { useState } from 'react';
import { Menu, Search, Bell, ChevronDown, Check, UserCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useInvoices } from '../../context/InvoiceContext';
import { useNavigate } from 'react-router-dom';

export default function Header({ onMenuClick, title = 'Dashboard', subtitle = 'Overview' }) {
  const { currentUser, switchRole, roles } = useAuth();
  const { notify } = useInvoices();
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleRoleChange = (role) => {
    switchRole(role);
    setRoleMenuOpen(false);
    navigate(`/${role}`);
    notify(`Switched to ${role.toUpperCase()} portal.`);
  };

  return (
    <header className="mb-7 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-xl border border-[#e5ece7] bg-white p-2.5 text-slate-600 lg:hidden"
        >
          <Menu size={19} />
        </button>
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[.16em] text-slate-400">
            {currentUser.role.toUpperCase()} PORTAL / {subtitle}
          </div>
          <h1 className="display mt-1 text-[22px] font-extrabold tracking-tight text-[#17251e] sm:text-[26px]">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* Search */}
        <div className="hidden h-10 w-56 items-center gap-2 rounded-xl border border-[#e6ece8] bg-white px-3 md:flex">
          <Search size={15} className="text-slate-400" />
          <input
            placeholder="Search records..."
            className="w-full bg-transparent text-xs outline-none placeholder:text-slate-400"
          />
        </div>

        {/* Notifications */}
        <button
          onClick={() => notify('Audit record log updated.')}
          className="relative rounded-xl border border-[#e6ece8] bg-white p-2.5 text-slate-500 hover:text-[#17633b]"
        >
          <Bell size={17} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-500 ring-2 ring-white" />
        </button>

        {/* Role Switcher Pill & Dropdown */}
        <div className="relative">
          <button
            onClick={() => setRoleMenuOpen(!roleMenuOpen)}
            className="flex items-center gap-2 rounded-xl border border-[#e6ece8] bg-white p-1.5 pr-2.5 transition hover:bg-slate-50"
          >
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-[#e8f5ec] text-[11px] font-bold text-[#17633b]">
              {currentUser.avatar}
            </div>
            <div className="hidden text-left sm:block">
              <div className="text-xs font-semibold text-[#17251e]">{currentUser.businessName}</div>
              <div className="text-[10px] text-slate-400 capitalize">{currentUser.role}</div>
            </div>
            <ChevronDown size={13} className="text-slate-400 ml-1" />
          </button>

          {roleMenuOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-100 bg-white p-2 shadow-2xl z-50">
              <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Switch Role Profile
              </div>
              {roles.map(r => (
                <button
                  key={r}
                  onClick={() => handleRoleChange(r)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    currentUser.role === r
                      ? 'bg-[#eaf7ee] text-[#17633b]'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="capitalize">{r}</span>
                  {currentUser.role === r && <Check size={14} />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
