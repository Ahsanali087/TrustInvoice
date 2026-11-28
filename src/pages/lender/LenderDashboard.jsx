import React, { useState } from 'react';
import { useInvoices } from '../../context/InvoiceContext';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/common/StatusBadge';
import {
  Wallet, ShieldCheck, CheckCircle2, DollarSign, Store, ArrowRight,
  TrendingUp, Award, Calculator, Clock3, AlertCircle
} from 'lucide-react';

export default function LenderDashboard() {
  const { invoices, submitOffer, notify } = useInvoices();
  const { currentUser } = useAuth();

  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [advanceRate, setAdvanceRate] = useState(85);
  const [feeRate, setFeeRate] = useState(2);
  const [showOfferModal, setShowOfferModal] = useState(false);

  // Available invoices are buyer-confirmed ('Verified') and not yet financed
  const availableInvoices = invoices.filter(i => i.status === 'Verified');
  const financedInvoices = invoices.filter(i => i.status === 'Financed');

  const totalFinancedValue = financedInvoices.reduce((acc, i) => acc + (i.amount || 0), 0);

  const handleOfferSubmit = () => {
    if (!selectedInvoice) return;
    submitOffer(selectedInvoice.id, {
      lenderId: currentUser.id,
      lenderName: currentUser.businessName,
      advanceRate: Number(advanceRate),
      feeRate: Number(feeRate)
    });
    setShowOfferModal(false);
    setSelectedInvoice(null);
  };

  // Calculations for preview
  const invAmount = selectedInvoice ? selectedInvoice.amount : 0;
  const calcAdvance = Math.round(invAmount * (advanceRate / 100));
  const calcFee = Math.round(invAmount * (feeRate / 100));
  const calcReserve = invAmount - calcAdvance;

  return (
    <div className="space-y-6">
      {/* Lender Hero Banner */}
      <div className="rounded-2xl bg-[#153f2c] p-6 text-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#a7edbc] uppercase tracking-wider">
            <Wallet size={16} /> Institutional Capital Portal
          </div>
          <h2 className="display mt-2 text-xl font-extrabold sm:text-2xl">
            Invoice Financing & Liquidity Management
          </h2>
          <p className="mt-1 max-w-xl text-xs text-white/70 leading-5">
            Browse buyer-confirmed, AI-risk-evaluated invoices. Submit financing offers with guaranteed platform duplicate-financing prevention.
          </p>
        </div>

        <div className="flex gap-4">
          <div className="rounded-xl bg-white/10 p-4 text-center">
            <div className="text-[10px] text-white/60 uppercase font-semibold">Available Opportunities</div>
            <div className="display text-2xl font-extrabold text-[#a7edbc]">{availableInvoices.length}</div>
          </div>
          <div className="rounded-xl bg-white/10 p-4 text-center">
            <div className="text-[10px] text-white/60 uppercase font-semibold">Financed Balance</div>
            <div className="display text-2xl font-extrabold text-white">Rs. {(totalFinancedValue / 1000000).toFixed(1)}M</div>
          </div>
        </div>
      </div>

      {/* Available Opportunities Table */}
      <div className="rounded-2xl border border-[#e8eee9] bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(20,50,35,.025)]">
        <h3 className="display text-base font-extrabold text-[#17251e] mb-4">
          Verified Invoices Available for Bidding ({availableInvoices.length})
        </h3>

        <div className="space-y-3">
          {availableInvoices.map(invoice => (
            <div
              key={invoice.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-[#fbfdfb] p-4 hover:border-[#25965a] transition"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm text-slate-800">{invoice.id}</span>
                  <span className="text-xs text-slate-500 font-medium">by {invoice.supplierName}</span>
                  <span className="rounded-full bg-emerald-50 text-emerald-700 px-2 py-0.5 text-[10px] font-bold">
                    Buyer-Confirmed
                  </span>
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  Buyer: <strong className="text-slate-800">{invoice.buyer}</strong> · Amount: <strong className="text-emerald-700 text-sm">{invoice.amountFormatted}</strong> · Due on {invoice.due}
                </div>
                <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-3">
                  <span>AI Risk Score: <strong className="text-slate-700">{invoice.riskScore || 10}/100 ({invoice.riskCategory})</strong></span>
                  <span>Blockchain Proof: <strong className="text-blue-700 font-mono">Verified</strong></span>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedInvoice(invoice);
                  setShowOfferModal(true);
                }}
                className="rounded-xl bg-[#17633b] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#124d2e] transition shrink-0 flex items-center gap-1.5 shadow-sm"
              >
                <DollarSign size={14} /> Submit Financing Offer
              </button>
            </div>
          ))}

          {availableInvoices.length === 0 && (
            <div className="py-8 text-center text-xs text-slate-400">
              No new verified invoices ready for bidding right now. Check back as buyers confirm incoming invoices.
            </div>
          )}
        </div>
      </div>

      {/* Active Financed Portfolio */}
      <div className="rounded-2xl border border-[#e8eee9] bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(20,50,35,.025)]">
        <h3 className="display text-base font-extrabold text-[#17251e] mb-3">
          Your Financed Portfolio ({financedInvoices.length})
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-bold uppercase text-slate-400">
                <th className="py-3">Invoice</th>
                <th className="py-3">Supplier</th>
                <th className="py-3">Buyer</th>
                <th className="py-3">Advance Disbursed</th>
                <th className="py-3">Financing Fee</th>
                <th className="py-3">Maturity Date</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {financedInvoices.map(inv => (
                <tr key={inv.id} className="border-b border-slate-50">
                  <td className="py-3 font-bold text-slate-800">{inv.id}</td>
                  <td className="py-3 text-slate-600">{inv.supplierName}</td>
                  <td className="py-3 text-slate-600">{inv.buyer}</td>
                  <td className="py-3 font-bold text-slate-800">Rs. {inv.financingRecord?.advanceDisbursed?.toLocaleString() || inv.amount * 0.85}</td>
                  <td className="py-3 font-bold text-emerald-700">Rs. {inv.financingRecord?.financingFee?.toLocaleString() || inv.amount * 0.02}</td>
                  <td className="py-3 text-slate-500">{inv.due}</td>
                  <td className="py-3">
                    <span className="rounded-full bg-blue-50 text-blue-700 px-2 py-0.5 text-[10px] font-bold">
                      Active Advance
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Make Offer Modal */}
      {showOfferModal && selectedInvoice && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="display text-lg font-extrabold text-[#17251e]">
              Submit Financing Terms
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Provide an advance rate and financing fee for <strong className="text-slate-800">{selectedInvoice.id}</strong> ({selectedInvoice.amountFormatted}).
            </p>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-600 block mb-1">Advance Rate (%)</label>
                <input
                  type="number"
                  min="50"
                  max="95"
                  value={advanceRate}
                  onChange={e => setAdvanceRate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-[#25965a]"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-600 block mb-1">Financing Fee (%)</label>
                <input
                  type="number"
                  min="0.5"
                  max="10"
                  step="0.1"
                  value={feeRate}
                  onChange={e => setFeeRate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-[#25965a]"
                />
              </div>
            </div>

            {/* Transparent Calculation Breakdown */}
            <div className="mt-5 rounded-xl border border-slate-100 bg-[#f9fcf9] p-4 text-xs space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Transparent Settlement Calculator
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Advance to Supplier:</span>
                <span className="font-bold text-slate-800">Rs. {calcAdvance.toLocaleString()} ({advanceRate}%)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Lender Financing Fee:</span>
                <span className="font-bold text-emerald-700">Rs. {calcFee.toLocaleString()} ({feeRate}%)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Reserve Held in Escrow:</span>
                <span className="font-bold text-slate-800">Rs. {calcReserve.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t border-slate-200/60 pt-2 text-slate-600">
                <span>Supplier settlement upon buyer payment:</span>
                <span className="font-bold text-slate-800">Rs. {(calcReserve - calcFee).toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-blue-50 p-3 text-[10px] leading-4 text-blue-800">
              <ShieldCheck size={13} className="mr-1 inline text-blue-600" />
              If accepted by the supplier, the invoice will be atomically locked to your account on the smart contract registry, preventing duplicate financing.
            </div>

            <div className="mt-5 flex gap-2">
              <button
                onClick={() => setShowOfferModal(false)}
                className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleOfferSubmit}
                className="flex-1 rounded-xl bg-[#17633b] py-2.5 text-xs font-bold text-white hover:bg-[#124d2e]"
              >
                Confirm Offer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
