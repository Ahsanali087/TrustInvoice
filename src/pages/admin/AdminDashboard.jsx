import React from 'react';
import { useInvoices } from '../../context/InvoiceContext';
import StatusBadge from '../../components/common/StatusBadge';
import {
  ShieldCheck, AlertTriangle, Scale, Users, FileSearch,
  CheckCircle2, Activity, Hash, Lock, RefreshCw
} from 'lucide-react';

export default function AdminDashboard() {
  const { invoices, auditLogs, notify } = useInvoices();

  const totalVolume = invoices.reduce((acc, i) => acc + (i.amount || 0), 0);
  const financedCount = invoices.filter(i => i.status === 'Financed').length;
  const highRiskCount = invoices.filter(i => (i.riskScore || 0) >= 60).length;

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-2xl bg-[#143c2a] p-6 text-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#a7edbc] uppercase tracking-wider">
            <Scale size={16} /> Compliance & Network Administration
          </div>
          <h2 className="display mt-2 text-xl font-extrabold sm:text-2xl">
            TrustInvoice Platform Monitoring
          </h2>
          <p className="mt-1 max-w-xl text-xs text-white/70 leading-5">
            Monitor real-time network transactions, review flagged high-risk invoices, audit blockchain event logs, and safeguard network liquidity.
          </p>
        </div>

        <div className="flex gap-3">
          <div className="rounded-xl bg-white/10 p-3 text-center">
            <div className="text-[10px] text-white/60 uppercase font-semibold">Total Invoices</div>
            <div className="display text-xl font-extrabold text-[#a7edbc]">{invoices.length}</div>
          </div>
          <div className="rounded-xl bg-white/10 p-3 text-center">
            <div className="text-[10px] text-white/60 uppercase font-semibold">Flagged Invoices</div>
            <div className="display text-xl font-extrabold text-rose-300">{highRiskCount}</div>
          </div>
        </div>
      </div>

      {/* Flagged / High-Risk Invoices for Manual Compliance Review */}
      <div className="rounded-2xl border border-rose-100 bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(20,50,35,.025)]">
        <div className="flex items-center justify-between mb-3">
          <h3 className="display text-base font-extrabold text-[#17251e] flex items-center gap-2">
            <AlertTriangle size={18} className="text-rose-600" />
            Flagged & Under Review Invoices ({invoices.filter(i => i.status === 'Under review' || (i.riskScore || 0) >= 60).length})
          </h3>
          <span className="text-xs text-slate-400">Triggered by rule-based anomaly engine</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-y border-slate-100 text-[10px] font-bold uppercase text-slate-400">
                <th className="py-3">Invoice</th>
                <th className="py-3">Supplier</th>
                <th className="py-3">Buyer</th>
                <th className="py-3">Amount</th>
                <th className="py-3">Risk Score</th>
                <th className="py-3">Detected Issue</th>
                <th className="py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {invoices.filter(i => i.status === 'Under review' || (i.riskScore || 0) >= 60).map(inv => (
                <tr key={inv.id} className="border-b border-slate-50">
                  <td className="py-3 font-bold text-slate-800">{inv.id}</td>
                  <td className="py-3 text-slate-600">{inv.supplierName}</td>
                  <td className="py-3 text-slate-600">{inv.buyer}</td>
                  <td className="py-3 font-bold text-slate-800">{inv.amountFormatted}</td>
                  <td className="py-3">
                    <span className="rounded-md bg-rose-50 text-rose-700 px-2 py-0.5 font-bold text-[10px]">
                      {inv.riskScore}/100 ({inv.riskCategory})
                    </span>
                  </td>
                  <td className="py-3 text-slate-600">
                    {inv.verificationDetails?.anomalies?.[0] || 'Metadata review required'}
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => notify(`Invoice ${inv.id} approved by Compliance Authority.`)}
                      className="rounded-lg bg-[#eff7f1] px-2.5 py-1 text-[11px] font-bold text-[#17633b] hover:bg-[#dff0e3]"
                    >
                      Clear Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Immutable Audit Log Trail */}
      <div className="rounded-2xl border border-[#e8eee9] bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(20,50,35,.025)]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="display text-base font-extrabold text-[#17251e]">
              System Audit Logs & Event Feed
            </h3>
            <p className="text-xs text-slate-400">
              Tamper-evident chronological record of all uploads, verifications, confirmations, and financing events.
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {auditLogs.map(log => (
            <div
              key={log.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-slate-100 bg-[#f9fbf9] p-3 text-xs"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-slate-400">{log.timestamp}</span>
                <span className="font-semibold text-slate-800">{log.actor}</span>
                <span className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[10px] font-bold font-mono text-slate-700">
                  {log.action}
                </span>
                <span className="text-slate-500 font-medium">{log.target}</span>
              </div>

              <div className="flex items-center gap-2 text-[11px] font-mono text-slate-600">
                <span className="truncate max-w-xs">{log.hash}</span>
                <span className="rounded-full bg-emerald-50 text-emerald-700 px-2 py-0.5 text-[10px] font-bold shrink-0">
                  {log.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
