import React, { useState, useMemo } from 'react';
import { useInvoices } from '../../context/InvoiceContext';
import StatusBadge from '../../components/common/StatusBadge';
import { Search, Filter, Eye, ArrowUpRight, ShieldCheck, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function MyInvoices() {
  const { invoices } = useInvoices();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => invoices.filter(i => {
    const matchesSearch = `${i.id} ${i.buyer} ${i.status} ${i.poNumber}`.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || i.status === filter;
    return matchesSearch && matchesFilter;
  }), [invoices, search, filter]);

  return (
    <div className="space-y-5">
      {/* Top action header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center rounded-2xl border border-[#e8eee9] bg-white p-5">
        <div>
          <h2 className="display text-lg font-extrabold text-[#17251e]">All Invoice Records</h2>
          <p className="text-xs text-slate-400 mt-0.5">Manage, track verification status, and view financing offers for your uploaded invoices.</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 px-3 bg-white">
            <Search size={14} className="text-slate-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by ID, buyer or PO..."
              className="w-48 bg-transparent text-xs outline-none"
            />
          </div>
          <div className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 px-3 bg-white">
            <Filter size={14} className="text-slate-400" />
            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
              className="bg-transparent text-xs font-semibold outline-none"
            >
              <option>All</option>
              <option>Verified</option>
              <option>Financed</option>
              <option>Awaiting buyer</option>
              <option>Under review</option>
              <option>Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Invoices Table Card */}
      <div className="rounded-2xl border border-[#e8eee9] bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(20,50,35,.025)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-y border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <th className="py-3 pl-2">Invoice & PO</th>
                <th className="py-3">Buyer Company</th>
                <th className="py-3">Amount</th>
                <th className="py-3">Issue Date</th>
                <th className="py-3">Due Date</th>
                <th className="py-3">Risk Category</th>
                <th className="py-3">Status</th>
                <th className="py-3 pr-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(invoice => (
                <tr key={invoice.id} className="border-b border-slate-50 text-xs transition hover:bg-[#fbfdfb]">
                  <td className="py-4 pl-2">
                    <span className="font-bold text-slate-800">{invoice.id}</span>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">{invoice.poNumber}</div>
                  </td>
                  <td className="py-4 font-medium text-slate-700">{invoice.buyer}</td>
                  <td className="py-4 font-bold text-slate-800">
                    {invoice.amountFormatted || `Rs. ${invoice.amount?.toLocaleString()}`}
                  </td>
                  <td className="py-4 text-slate-500">{invoice.date}</td>
                  <td className="py-4 text-slate-500">{invoice.due}</td>
                  <td className="py-4">
                    <span className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-bold ${
                      invoice.riskCategory === 'Low' ? 'bg-emerald-50 text-emerald-700' :
                      invoice.riskCategory === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                    }`}>
                      {invoice.riskCategory} ({invoice.riskScore || 0})
                    </span>
                  </td>
                  <td className="py-4">
                    <StatusBadge value={invoice.status} />
                  </td>
                  <td className="py-4 pr-2 text-right">
                    <button
                      onClick={() => navigate(`/supplier/invoices/${invoice.id}`)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#eff7f1] px-2.5 py-1.5 text-[11px] font-bold text-[#17633b] hover:bg-[#dff0e3]"
                    >
                      View Details <ArrowUpRight size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-xs text-slate-400">No invoices found matching criteria.</div>
          )}
        </div>
      </div>
    </div>
  );
}
