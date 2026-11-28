import React, { useState } from 'react';
import { useInvoices } from '../../context/InvoiceContext';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/common/StatusBadge';
import {
  FileCheck2, CheckCircle2, XCircle, AlertTriangle, Clock3,
  ShieldCheck, FileText, Check, X
} from 'lucide-react';

export default function BuyerDashboard() {
  const { invoices, confirmInvoice, rejectInvoice, notify } = useInvoices();
  const { currentUser } = useAuth();

  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [rejectReason, setRejectReason] = useState('');
  const [goodsReceived, setGoodsReceived] = useState(true);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);

  // Invoices pending this buyer's confirmation or assigned to buyer
  const pendingInvoices = invoices.filter(i => i.status === 'Awaiting buyer' || i.status === 'Under review');
  const confirmedInvoices = invoices.filter(i => i.buyerConfirmation?.confirmed);

  const handleConfirmSubmit = () => {
    if (!selectedInvoice) return;
    confirmInvoice(selectedInvoice.id, {
      confirmedAmount: selectedInvoice.amount,
      confirmedDueDate: selectedInvoice.due,
      goodsDelivered: goodsReceived
    });
    setShowConfirmModal(false);
    setSelectedInvoice(null);
  };

  const handleRejectSubmit = () => {
    if (!selectedInvoice) return;
    if (!rejectReason) return notify('Please provide a reason for rejecting the invoice.');
    rejectInvoice(selectedInvoice.id, rejectReason);
    setShowRejectModal(false);
    setSelectedInvoice(null);
    setRejectReason('');
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl bg-[#153f2c] p-6 text-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#a7edbc] uppercase tracking-wider">
            <FileCheck2 size={16} /> Buyer Procurement Portal
          </div>
          <h2 className="display mt-2 text-xl font-extrabold sm:text-2xl">
            Pending Supplier Invoices
          </h2>
          <p className="mt-1 max-w-xl text-xs text-white/70 leading-5">
            Independently review, confirm or dispute invoices sent by your suppliers before they become eligible for financing.
          </p>
        </div>

        <div className="rounded-xl bg-white/10 p-4 shrink-0 text-center sm:text-right">
          <div className="text-[10px] text-white/60 uppercase font-semibold">Invoices Pending Review</div>
          <div className="display text-3xl font-extrabold text-[#a7edbc]">{pendingInvoices.length}</div>
        </div>
      </div>

      {/* Pending Confirmation Table */}
      <div className="rounded-2xl border border-[#e8eee9] bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(20,50,35,.025)]">
        <h3 className="display text-base font-extrabold text-[#17251e] mb-4">
          Awaiting Your Independent Confirmation ({pendingInvoices.length})
        </h3>

        <div className="space-y-3">
          {pendingInvoices.map(invoice => (
            <div
              key={invoice.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-[#fbfdfb] p-4 hover:border-[#25965a] transition"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm text-slate-800">{invoice.id}</span>
                  <span className="text-xs text-slate-500 font-medium">from {invoice.supplierName || 'Ahsan Traders'}</span>
                  <StatusBadge value={invoice.status} />
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Claimed Amount: <strong className="text-slate-800">{invoice.amountFormatted}</strong> · Due Date: <strong>{invoice.due}</strong> · PO: <span className="font-mono">{invoice.poNumber}</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  AI Risk Score: <span className="font-bold text-slate-600">{invoice.riskScore || 10}/100</span> · SHA-256 Verified
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => {
                    setSelectedInvoice(invoice);
                    setShowRejectModal(true);
                  }}
                  className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 transition flex items-center gap-1.5"
                >
                  <XCircle size={14} /> Dispute / Reject
                </button>
                <button
                  onClick={() => {
                    setSelectedInvoice(invoice);
                    setShowConfirmModal(true);
                  }}
                  className="rounded-xl bg-[#17633b] px-4 py-2 text-xs font-bold text-white hover:bg-[#124d2e] transition flex items-center gap-1.5 shadow-sm"
                >
                  <CheckCircle2 size={14} /> Confirm Authenticity
                </button>
              </div>
            </div>
          ))}

          {pendingInvoices.length === 0 && (
            <div className="py-8 text-center text-xs text-slate-400">
              No invoices currently pending confirmation. All supplier submissions are verified!
            </div>
          )}
        </div>
      </div>

      {/* Confirmed History */}
      <div className="rounded-2xl border border-[#e8eee9] bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(20,50,35,.025)]">
        <h3 className="display text-base font-extrabold text-[#17251e] mb-3">
          Confirmed Invoices History ({confirmedInvoices.length})
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-bold uppercase text-slate-400">
                <th className="py-3">Invoice</th>
                <th className="py-3">Supplier</th>
                <th className="py-3">Confirmed Amount</th>
                <th className="py-3">Confirmed Date</th>
                <th className="py-3">Blockchain Status</th>
              </tr>
            </thead>
            <tbody>
              {confirmedInvoices.map(inv => (
                <tr key={inv.id} className="border-b border-slate-50">
                  <td className="py-3 font-bold text-slate-800">{inv.id}</td>
                  <td className="py-3 text-slate-600">{inv.supplierName || 'Ahsan Traders'}</td>
                  <td className="py-3 font-bold text-slate-800">{inv.amountFormatted}</td>
                  <td className="py-3 text-slate-500">{inv.buyerConfirmation?.confirmedAt}</td>
                  <td className="py-3">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      <ShieldCheck size={12} /> Registered on-chain
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && selectedInvoice && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="display text-lg font-extrabold text-[#17251e]">
              Confirm Invoice Authenticity
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Confirming this invoice verifies that the goods/services have been received and that you will honor the payment of <strong className="text-slate-800">{selectedInvoice.amountFormatted}</strong> on the due date.
            </p>

            <div className="mt-4 rounded-xl bg-slate-50 p-3 text-xs space-y-1">
              <div>Invoice: <strong className="text-slate-800">{selectedInvoice.id}</strong></div>
              <div>Supplier: <strong className="text-slate-800">{selectedInvoice.supplierName}</strong></div>
              <div>Due Date: <strong className="text-slate-800">{selectedInvoice.due}</strong></div>
            </div>

            <div className="mt-4">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={goodsReceived}
                  onChange={e => setGoodsReceived(e.target.checked)}
                  className="rounded border-slate-300 text-[#17633b] focus:ring-[#17633b]"
                />
                I certify that the goods/services have been received in full.
              </label>
            </div>

            <div className="mt-4 rounded-xl bg-emerald-50 p-3 text-[10px] text-emerald-800 leading-4">
              <ShieldCheck size={13} className="mr-1 inline text-emerald-600" />
              Upon confirmation, this invoice's cryptographic hash will be permanently recorded in the on-chain registry.
            </div>

            <div className="mt-5 flex gap-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmSubmit}
                className="flex-1 rounded-xl bg-[#17633b] py-2.5 text-xs font-bold text-white hover:bg-[#124d2e]"
              >
                Confirm & Record
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && selectedInvoice && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="display text-lg font-extrabold text-rose-700">
              Dispute or Reject Invoice
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Provide an explanation for the rejection. Disputed invoices cannot proceed to financing.
            </p>

            <div className="mt-4">
              <label className="text-[11px] font-semibold text-slate-600 block mb-1">Reason for Rejection</label>
              <textarea
                rows={3}
                value={rejectReason}
                onChange={e => setRejectReason(e.target.value)}
                placeholder="e.g. Discrepancy in quantities delivered, damaged goods, or pricing mismatch..."
                className="w-full rounded-xl border border-slate-200 p-2.5 text-xs outline-none focus:border-rose-500"
              />
            </div>

            <div className="mt-5 flex gap-2">
              <button
                onClick={() => setShowRejectModal(false)}
                className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleRejectSubmit}
                className="flex-1 rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white hover:bg-rose-700"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
