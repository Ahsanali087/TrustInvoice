import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useInvoices } from '../../context/InvoiceContext';
import StatusBadge from '../../components/common/StatusBadge';
import {
  ShieldCheck, AlertTriangle, CheckCircle2, Clock3, ArrowLeft,
  FileText, Landmark, Store, ExternalLink, Hash, Check
} from 'lucide-react';

export default function InvoiceDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { invoices, acceptOffer } = useInvoices();

  const invoice = invoices.find(i => i.id === id) || invoices[0];

  return (
    <div className="space-y-6">
      {/* Back button & title */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
        >
          <ArrowLeft size={14} /> Back to Invoices
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Current Status:</span>
          <StatusBadge value={invoice.status} />
        </div>
      </div>

      {/* Main Metadata Card */}
      <div className="rounded-2xl border border-[#e8eee9] bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Invoice Details</div>
            <h2 className="display mt-1 text-2xl font-extrabold text-[#17251e]">{invoice.id}</h2>
            <div className="text-xs text-slate-500 mt-1">
              Issued to: <span className="font-bold text-slate-700">{invoice.buyer}</span> · PO: <span className="font-mono text-slate-700">{invoice.poNumber}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-400">Total Invoice Amount</div>
            <div className="display mt-1 text-3xl font-extrabold text-[#17251e]">
              {invoice.amountFormatted || `Rs. ${invoice.amount?.toLocaleString()}`}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Due on: {invoice.due}</div>
          </div>
        </div>

        {/* 3 Status Modules: AI Verification, Buyer Confirmation, Blockchain */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* AI Verification */}
          <div className="rounded-xl border border-slate-100 bg-[#f9fbf9] p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">1. AI Verification</span>
              <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                invoice.riskCategory === 'Low' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              }`}>
                Risk: {invoice.riskScore}/100 ({invoice.riskCategory})
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-600">
              {invoice.verificationDetails?.duplicateCheck || 'Document verified against platform registry.'}
            </p>
            {invoice.verificationDetails?.anomalies?.length > 0 ? (
              <div className="mt-2 text-[10px] text-rose-600 space-y-1">
                {invoice.verificationDetails.anomalies.map((a, i) => (
                  <div key={i} className="flex items-start gap-1">
                    <AlertTriangle size={12} className="shrink-0 mt-0.5" />
                    <span>{a}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                <CheckCircle2 size={13} /> Zero anomalies detected
              </div>
            )}
          </div>

          {/* Buyer Confirmation */}
          <div className="rounded-xl border border-slate-100 bg-[#f9fbf9] p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">2. Buyer Confirmation</span>
              <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                invoice.buyerConfirmation?.confirmed ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
              }`}>
                {invoice.buyerConfirmation?.confirmed ? 'Confirmed' : 'Pending Action'}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-600">
              {invoice.buyerConfirmation?.confirmed
                ? `Confirmed by buyer on ${invoice.buyerConfirmation.confirmedAt}. Receipt of goods verified.`
                : 'Invitation dispatched to procurement department. Awaiting verification of goods delivery.'}
            </p>
          </div>

          {/* Blockchain Registry */}
          <div className="rounded-xl border border-slate-100 bg-[#f9fbf9] p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">3. Blockchain Registry</span>
              <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                invoice.blockchainTxHash ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-500'
              }`}>
                {invoice.blockchainTxHash ? 'Immutable On-Chain' : 'Off-Chain Draft'}
              </span>
            </div>
            <p className="mt-2 text-[11px] font-mono text-slate-600 truncate">
              Hash: {invoice.documentHash || 'Pending calculation'}
            </p>
            {invoice.blockchainTxHash && (
              <div className="mt-2 text-[10px] text-blue-700 font-mono truncate">
                Tx: {invoice.blockchainTxHash}
              </div>
            )}
          </div>
        </div>

        {/* Invoice Items Table */}
        <div className="mt-8">
          <h3 className="display text-sm font-bold text-[#17251e] mb-3">Invoice Line Items</h3>
          <div className="overflow-x-auto rounded-xl border border-slate-100">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[10px] font-bold uppercase text-slate-400">
                <tr>
                  <th className="p-3">Item Description</th>
                  <th className="p-3 text-right">Quantity</th>
                  <th className="p-3 text-right">Unit Price</th>
                  <th className="p-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {(invoice.items || []).map((item, idx) => (
                  <tr key={idx} className="border-t border-slate-100">
                    <td className="p-3 font-medium text-slate-700">{item.desc}</td>
                    <td className="p-3 text-right text-slate-600">{item.qty}</td>
                    <td className="p-3 text-right text-slate-600">Rs. {item.unitPrice?.toLocaleString()}</td>
                    <td className="p-3 text-right font-bold text-slate-800">Rs. {item.total?.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Financing Offers Section */}
      <div className="rounded-2xl border border-[#e8eee9] bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="display text-base font-extrabold text-[#17251e]">Financing Offers</h3>
            <p className="text-xs text-slate-400">
              Select one competitive lender advance to unlock working capital immediately.
            </p>
          </div>
        </div>

        {invoice.status === 'Financed' ? (
          <div className="rounded-xl bg-blue-50 border border-blue-200 p-4">
            <div className="flex items-center gap-2 font-bold text-blue-900 text-sm">
              <CheckCircle2 size={16} className="text-blue-600" />
              Invoice is Financed
            </div>
            <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div><span className="text-slate-500 block">Lender:</span> <span className="font-semibold">{invoice.financingRecord?.lenderName}</span></div>
              <div><span className="text-slate-500 block">Advance Disbursed:</span> <span className="font-semibold">Rs. {invoice.financingRecord?.advanceDisbursed?.toLocaleString()}</span></div>
              <div><span className="text-slate-500 block">Financing Fee:</span> <span className="font-semibold">Rs. {invoice.financingRecord?.financingFee?.toLocaleString()}</span></div>
              <div><span className="text-slate-500 block">Reserve Held:</span> <span className="font-semibold">Rs. {invoice.financingRecord?.reserveHeld?.toLocaleString()}</span></div>
            </div>
          </div>
        ) : (invoice.financingOffers || []).length > 0 ? (
          <div className="space-y-3">
            {invoice.financingOffers.map(offer => (
              <div
                key={offer.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 hover:border-[#25965a] transition bg-white"
              >
                <div>
                  <div className="font-bold text-sm text-[#17251e]">{offer.lenderName}</div>
                  <div className="text-xs text-slate-500 mt-1">
                    Advance: <strong className="text-slate-800">Rs. {offer.advanceAmount?.toLocaleString()}</strong> ({offer.advanceRate}%) · Fee: <strong>Rs. {offer.feeAmount?.toLocaleString()}</strong> ({offer.feeRate}%)
                  </div>
                  <div className="text-[11px] text-emerald-700 mt-1">
                    Remaining reserve paid to you upon buyer settlement: <strong>Rs. {offer.supplierReceivesAtSettlement?.toLocaleString()}</strong>
                  </div>
                </div>

                <button
                  onClick={() => acceptOffer(invoice.id, offer.id)}
                  className="rounded-xl bg-[#17633b] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#124d2e] transition shrink-0"
                >
                  Accept Offer
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center text-xs text-slate-400">
            No active financing offers submitted yet. Once buyers confirm the invoice, lenders can submit advances.
          </div>
        )}
      </div>
    </div>
  );
}
