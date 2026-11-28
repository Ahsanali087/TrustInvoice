import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useInvoices } from '../../context/InvoiceContext';

export default function DashboardLayout({ children, title, subtitle }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { toast } = useInvoices();

  return (
    <div className="min-h-screen bg-[#f3f7f5] text-[#17251e]">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <Sidebar open={mobileOpen} setOpen={setMobileOpen} />
        
        <main className="min-w-0 flex-1 px-4 py-5 sm:px-7 lg:px-9 lg:py-7 flex flex-col justify-between">
          <div>
            <Header onMenuClick={() => setMobileOpen(true)} title={title} subtitle={subtitle} />
            {children}
          </div>

          <footer className="mt-12 flex flex-col justify-between gap-2 border-t border-[#e8eee9] pt-6 text-[10px] text-slate-400 sm:flex-row">
            <span>© 2026 TrustInvoice. Finance with confidence.</span>
            <span className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <ShieldCheck size={12} /> Secure document records
              </span>
              <span>Privacy</span>
              <span>Support</span>
            </span>
          </footer>
        </main>
      </div>

      {toast && (
        <div className="fixed bottom-5 right-5 z-[60] flex max-w-sm items-center gap-2 rounded-xl bg-[#183d2b] px-4 py-3 text-xs font-medium text-white shadow-xl animate-fade-in">
          <CheckCircle2 size={16} className="shrink-0 text-[#a7edbc]" />
          {toast}
        </div>
      )}
    </div>
  );
}
