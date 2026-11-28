import React from 'react';
import { useInvoices } from '../../context/InvoiceContext';
import { ShieldCheck, Blocks, CheckCircle2, Hash, ExternalLink, Link2 } from 'lucide-react';

export default function BlockchainTransactionsPage() {
  const { invoices } = useInvoices();

  const onChainInvoices = invoices.filter(i => i.blockchainTxHash);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-2xl bg-[#143c2a] p-6 text-white shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-[#a7edbc] uppercase tracking-wider">
          <Blocks size={16} /> Decentralized Ledger
        </div>
        <h2 className="display mt-2 text-xl font-extrabold sm:text-2xl">
          InvoiceRegistry Smart Contract Activity
        </h2>
        <p className="mt-1 max-w-2xl text-xs text-white/70 leading-5">
          All buyer-confirmed invoices are committed to the TrustInvoice Ethereum-compatible registry. Document SHA-256 hashes prevent duplicate financing across lenders.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
          <div className="rounded-xl bg-white/10 px-3 py-1.5 font-mono text-[11px]">
            Contract: 0x71C...9B14 (Sepolia Testnet)
          </div>
          <div className="rounded-xl bg-white/10 px-3 py-1.5 text-[11px] text-[#a7edbc] flex items-center gap-1.5">
            <CheckCircle2 size={13} /> Active & Synchronized
          </div>
        </div>
      </div>

      {/* Transactions Table Card */}
      <div className="rounded-2xl border border-[#e8eee9] bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(20,50,35,.025)]">
        <h3 className="display text-base font-extrabold text-[#17251e] mb-4">
          On-Chain Invoice Registrations ({onChainInvoices.length})
        </h3>

        <div className="space-y-4">
          {onChainInvoices.map(inv => (
            <div key={inv.id} className="rounded-xl border border-slate-100 bg-[#f9fcf9] p-4 text-xs space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 pb-2">
                <span className="font-extrabold text-sm text-slate-800">
                  {inv.id} · {inv.buyer}
                </span>
                <span className="rounded-full bg-emerald-50 text-emerald-700 px-2.5 py-0.5 text-[11px] font-bold">
                  Block #{inv.blockchainBlock || '4892110'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                <div>
                  <span className="text-slate-400 block">Transaction Hash (TxHash):</span>
                  <span className="font-mono text-blue-700 truncate block">
                    {inv.blockchainTxHash}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Document SHA-256 Hash:</span>
                  <span className="font-mono text-slate-700 truncate block">
                    {inv.documentHash}
                  </span>
                </div>
              </div>

              <div className="text-[10px] text-slate-500 pt-1 flex items-center justify-between">
                <span>Event: <code>InvoiceRegistered(bytes32 docHash, uint256 amount)</code></span>
                <span className="text-emerald-700 font-semibold">Protected against duplicate financing</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
