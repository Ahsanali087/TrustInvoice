import React from 'react';
import { useInvoices } from '../../context/InvoiceContext';
import { Store, ShieldCheck, CheckCircle2, AlertTriangle, ArrowRight, Wallet, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function FinancingMarketplacePage() {
  const { invoices, acceptOffer } = useInvoices();
  const navigate = useNavigate();

  // Eligible invoices are Verified or Financed
  const eligibleInvoices = invoices.filter(i => i.status === 'Verified' || i.status === 'Financed');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl bg-[#153f2c] p-6 text-white shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-[#a7edbc] uppercase tracking-wider">
          <Store size={16} /> Liquidity Hub
        </div>
        <h2 className="display mt-2 text-xl font-extrabold sm:text-2xl">
          Invoice Financing Marketplace
        </h2>
        <p className="mt-1 max-w-2xl text-xs text-white/70 leading-5">
          Verified, buyer-confirmed invoices qualify for competitive instant advances from participating institutional and private lenders.
        </p>
      </div>

      {/* Invoices with Offers */}
      <div className="space-y-4">
        {eligibleInvoices.map(invoice => {
          const isFinanced = invoice.status === 'Financed';
          const offers = invoice.financingOffers || [];

          return (
            <div
              key={invoice.id}
              className={`rounded-2xl border p-5 sm:p-6 shadow-[0_2px_10px_rgba(20,50,35,.025)] bg-white ${
                isFinanced ? 'border-blue-200' : 'border-[#e8eee9]'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-base text-slate-800">{invoice.id}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      isFinanced ? 'bg-blue-50 text-blue-700' : 'bg-emerald-50 text-emerald-700'
                    }`}>
                      {invoice.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    Buyer: <strong className="text-slate-700">{invoice.buyer}</strong> · Due on {invoice.due}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Face Value</div>
                  <div className="display text-xl font-extrabold text-slate-800">{invoice.amountFormatted}</div>
                </div>
              </div>

              {/* Offers Section */}
              <div className="mt-4">
                {isFinanced ? (
                  <div className="rounded-xl bg-blue-50/70 p-4 border border-blue-100">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                        <CheckCircle2 size={15} className="text-blue-600" />
                        Financed by {invoice.financingRecord?.lenderName}
                      </span>
                      <span className="text-[11px] font-mono text-blue-700">
                        Protected against double-financing
                      </span>
                    </div>
                    <div className="mt-2 text-xs text-slate-600 flex gap-4">
                      <span>Advance Disbursed: <strong>Rs. {invoice.financingRecord?.advanceDisbursed?.toLocaleString()}</strong></span>
                      <span>Financing Fee: <strong>Rs. {invoice.financingRecord?.financingFee?.toLocaleString()}</strong></span>
                    </div>
                  </div>
                ) : offers.length > 0 ? (
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Available Financing Offers ({offers.length}):
                    </div>
                    {offers.map(offer => (
                      <div
                        key={offer.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-[#fbfdfb] p-4 hover:border-[#25965a] transition"
                      >
                        <div>
                          <div className="font-bold text-sm text-slate-800">{offer.lenderName}</div>
                          <div className="mt-1 text-xs text-slate-600">
                            Immediate Advance: <strong className="text-emerald-700">Rs. {offer.advanceAmount?.toLocaleString()}</strong> ({offer.advanceRate}%) · Fee: Rs. {offer.feeAmount?.toLocaleString()} ({offer.feeRate}%)
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-500">
                            Reserve at settlement: Rs. {offer.supplierReceivesAtSettlement?.toLocaleString()}
                          </div>
                        </div>

                        <button
                          onClick={() => acceptOffer(invoice.id, offer.id)}
                          className="rounded-xl bg-[#17633b] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#124d2e] transition shrink-0"
                        >
                          Accept Offer & Disburse
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl bg-slate-50 p-4 text-center text-xs text-slate-400">
                    Awaiting lender bid submissions. Verified buyer confirmation is visible on the lender marketplace.
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
