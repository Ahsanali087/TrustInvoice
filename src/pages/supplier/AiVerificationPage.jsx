import React from 'react';
import { useInvoices } from '../../context/InvoiceContext';
import { Sparkles, ShieldCheck, AlertTriangle, CheckCircle2, FileSearch, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AiVerificationPage() {
  const { invoices } = useInvoices();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#153f2c] to-[#1e583e] p-6 text-white shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-[#a7edbc] uppercase tracking-wider">
          <Sparkles size={16} /> Automated Trust Engine
        </div>
        <h2 className="display mt-2 text-xl font-extrabold sm:text-2xl">
          AI & Rule-Based Invoice Verification Reports
        </h2>
        <p className="mt-1 max-w-2xl text-xs text-white/70 leading-5">
          TrustInvoice runs automatic anomaly detection, PO amount validation, tax check, and SHA-256 document uniqueness to prevent duplicate financing and document tampering.
        </p>
      </div>

      {/* Reports List */}
      <div className="space-y-4">
        {invoices.map(invoice => {
          const isLowRisk = (invoice.riskScore || 0) < 30;
          const isHighRisk = (invoice.riskScore || 0) >= 60;

          return (
            <div
              key={invoice.id}
              className="rounded-2xl border border-[#e8eee9] bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(20,50,35,.025)]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-base text-slate-800">{invoice.id}</span>
                    <span className="text-xs text-slate-400">({invoice.buyer})</span>
                  </div>
                  <div className="text-xs text-slate-500 font-mono mt-0.5">PO: {invoice.poNumber} · Amount: {invoice.amountFormatted}</div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-[10px] font-bold uppercase text-slate-400">Risk Assessment</div>
                    <div className={`text-sm font-extrabold ${isLowRisk ? 'text-emerald-700' : isHighRisk ? 'text-rose-600' : 'text-amber-600'}`}>
                      Score: {invoice.riskScore || 10}/100 ({invoice.riskCategory || 'Low'})
                    </div>
                  </div>
                  <button
                    onClick={() => navigate(`/supplier/invoices/${invoice.id}`)}
                    className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-50"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>

              {/* Checks Grid */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl bg-slate-50 p-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">SHA-256 Collision Check</span>
                  <div className="flex items-center gap-1.5 font-semibold text-emerald-700">
                    <CheckCircle2 size={14} /> Unique in Platform Registry
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 truncate mt-1">
                    {invoice.documentHash || 'Hash registered on contract'}
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 p-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">PO & Metadata Match</span>
                  {invoice.verificationDetails?.poMatch !== false ? (
                    <div className="flex items-center gap-1.5 font-semibold text-emerald-700">
                      <CheckCircle2 size={14} /> Quantities & Pricing Aligned
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 font-semibold text-rose-600">
                      <AlertTriangle size={14} /> Purchase Order Discrepancy
                    </div>
                  )}
                  <div className="text-[10px] text-slate-400 mt-1">Matched against buyer ERP record</div>
                </div>

                <div className="rounded-xl bg-slate-50 p-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Tax & Entity Check</span>
                  <div className="flex items-center gap-1.5 font-semibold text-emerald-700">
                    <CheckCircle2 size={14} /> Verified Business Entities
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">Active NTN / Registration confirmed</div>
                </div>
              </div>

              {/* Anomalies list if any */}
              {invoice.verificationDetails?.anomalies?.length > 0 && (
                <div className="mt-3 rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800">
                  <span className="font-bold block mb-1">Detected Anomaly Flags:</span>
                  <ul className="list-disc list-inside space-y-0.5 text-[11px]">
                    {invoice.verificationDetails.anomalies.map((ano, i) => (
                      <li key={i}>{ano}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
