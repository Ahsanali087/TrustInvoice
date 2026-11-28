import React, { useState, useMemo, useRef } from 'react';
import {
  ShieldCheck, FilePlus2, FileText, Clock3, Wallet, ChevronRight,
  Sparkles, TrendingUp, Search, Filter, Eye, UploadCloud, X, AlertTriangle
} from 'lucide-react';
import { useInvoices } from '../../context/InvoiceContext';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/common/StatusBadge';
import { useNavigate } from 'react-router-dom';

function MetricCard({ title, value, note, icon: Icon, trend, tone = 'green' }) {
  const toneClass = tone === 'blue'
    ? 'bg-blue-50 text-blue-700'
    : tone === 'amber'
    ? 'bg-amber-50 text-amber-700'
    : 'bg-emerald-50 text-emerald-700';

  return (
    <div className="rounded-2xl border border-[#e8eee9] bg-white p-4 shadow-[0_2px_10px_rgba(20,50,35,.025)] sm:p-5">
      <div className="flex items-start justify-between">
        <div className={`grid h-9 w-9 place-items-center rounded-xl ${toneClass}`}>
          <Icon size={18} />
        </div>
        {trend && (
          <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
            {trend}
          </span>
        )}
      </div>
      <div className="mt-4 display text-[25px] font-extrabold tracking-tight text-[#17251e]">{value}</div>
      <div className="mt-1 text-[12px] font-semibold text-slate-600">{title}</div>
      <div className="mt-1.5 text-[10px] text-slate-400">{note}</div>
    </div>
  );
}

export default function SupplierDashboard() {
  const { invoices, uploadInvoice, notify } = useInvoices();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [showUpload, setShowUpload] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadInvoiceNum, setUploadInvoiceNum] = useState('');
  const [uploadAmount, setUploadAmount] = useState('');
  const [uploadBuyer, setUploadBuyer] = useState('ABC Trading Ltd.');
  const fileRef = useRef(null);

  const filteredInvoices = useMemo(() => invoices.filter(i => {
    const matchesSearch = `${i.id} ${i.buyer} ${i.status}`.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || i.status === filter;
    return matchesSearch && matchesFilter;
  }), [invoices, search, filter]);

  const totalAmount = invoices.reduce((acc, i) => acc + (i.amount || 0), 0);
  const verifiedInvoices = invoices.filter(i => i.status === 'Verified');
  const financedInvoices = invoices.filter(i => i.status === 'Financed');
  const awaitingInvoices = invoices.filter(i => i.status === 'Awaiting buyer');
  const underReviewInvoices = invoices.filter(i => i.status === 'Under review');

  const handleUploadSubmit = () => {
    if (!selectedFile && !uploadAmount) {
      return notify('Please provide invoice details or select a file.');
    }
    uploadInvoice({
      invoiceNumber: uploadInvoiceNum || `INV-2026-00${invoices.length + 1}`,
      amount: uploadAmount || 220000,
      buyer: uploadBuyer,
      supplierName: currentUser.businessName,
      supplierId: currentUser.id
    });
    setShowUpload(false);
    setSelectedFile(null);
    setUploadInvoiceNum('');
    setUploadAmount('');
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="mb-6 flex flex-col justify-between gap-4 rounded-2xl bg-[#153f2c] p-5 text-white shadow-[0_10px_28px_rgba(18,60,39,.12)] sm:flex-row sm:items-center sm:p-6">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#a8e6bb]">
            <ShieldCheck size={14} /> Business account verified
          </div>
          <h2 className="display mt-2 text-xl font-extrabold sm:text-2xl">
            Good afternoon, {currentUser.name.split(' ')[0]}.
          </h2>
          <p className="mt-1 max-w-xl text-xs leading-5 text-white/65">
            Your invoice activity and financing position at a glance. Keep your cash flow moving with verified receivables.
          </p>
        </div>
        <button
          onClick={() => setShowUpload(true)}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#b7f18b] px-4 py-3 text-xs font-extrabold text-[#173c29] shadow-sm transition hover:bg-[#c9f6a7]"
        >
          <FilePlus2 size={16} /> Upload new invoice
        </button>
      </section>

      {/* KPI Cards Row */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total invoices"
          value={String(invoices.length)}
          note="Across all invoice statuses"
          icon={FileText}
          trend="+3 this month"
        />
        <MetricCard
          title="Verified invoices"
          value={String(verifiedInvoices.length)}
          note="Buyer-confirmed & eligible"
          icon={ShieldCheck}
          trend={`${Math.round((verifiedInvoices.length / (invoices.length || 1)) * 100)}% verified`}
        />
        <MetricCard
          title="Total financed"
          value="Rs. 1.2M"
          note="Financing accepted to date"
          icon={Wallet}
          tone="blue"
        />
        <MetricCard
          title="Awaiting confirmation"
          value={String(awaitingInvoices.length)}
          note="Buyer action required"
          icon={Clock3}
          tone="amber"
        />
      </section>

      {/* Middle Row: Donut Chart & Financing Snapshot */}
      <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[1.55fr_1fr]">
        <div className="rounded-2xl border border-[#e8eee9] bg-white p-5 shadow-[0_2px_10px_rgba(20,50,35,.025)] sm:p-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="display text-[15px] font-extrabold text-[#17251e]">Invoice verification</h3>
              <p className="mt-1 text-[11px] text-slate-400">Your invoice review pipeline</p>
            </div>
            <button
              onClick={() => navigate('/supplier/verification')}
              className="flex items-center gap-1 text-[11px] font-bold text-[#21834c]"
            >
              View report <ChevronRight size={14} />
            </button>
          </div>

          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
            {/* Donut Chart */}
            <div
              className="relative mx-auto grid h-40 w-40 shrink-0 place-items-center rounded-full sm:mx-0 shadow-inner"
              style={{
                background: 'conic-gradient(#239653 0 75%, #f0b84c 75% 90%, #e7ece9 90% 100%)'
              }}
            >
              <div className="grid h-[116px] w-[116px] place-items-center rounded-full bg-white text-center shadow-sm">
                <div>
                  <div className="display text-3xl font-extrabold text-[#17251e]">75%</div>
                  <div className="mt-0.5 text-[10px] text-slate-400">Verified</div>
                </div>
              </div>
            </div>

            {/* Breakdown Progress Bars */}
            <div className="w-full space-y-4">
              {[
                ['Verified', verifiedInvoices.length, '#239653'],
                ['Awaiting buyer', awaitingInvoices.length, '#f0b84c'],
                ['Under review', underReviewInvoices.length, '#d5ddd8']
              ].map(([label, n, color]) => (
                <div key={label}>
                  <div className="mb-1.5 flex justify-between text-xs">
                    <span className="font-semibold text-slate-600">{label}</span>
                    <span className="font-bold text-slate-800">{n} invoices</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${(n / (invoices.length || 1)) * 100}%`, background: color }}
                    />
                  </div>
                </div>
              ))}

              <div className="rounded-xl bg-[#f5faf6] p-3 text-[10px] leading-4 text-slate-500">
                <Sparkles size={13} className="mr-1 inline text-[#239653]" />
                AI flags inconsistencies for review; buyer confirmation is still required before an invoice becomes eligible for financing.
              </div>
            </div>
          </div>
        </div>

        {/* Financing Snapshot */}
        <div className="rounded-2xl border border-[#e8eee9] bg-white p-5 shadow-[0_2px_10px_rgba(20,50,35,.025)] sm:p-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="display text-[15px] font-extrabold text-[#17251e]">Financing snapshot</h3>
              <p className="mt-1 text-[11px] text-slate-400">Your receivables position</p>
            </div>
            <span className="rounded-lg bg-[#f2f7f3] px-2 py-1 text-[10px] font-semibold text-slate-500">
              This month
            </span>
          </div>

          <div className="mt-5">
            <div className="text-[10px] text-slate-400">Financing received</div>
            <div className="display mt-1 text-[27px] font-extrabold tracking-tight text-[#17251e]">
              Rs. 1,200,000
            </div>
            <div className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
              <TrendingUp size={12} /> +12.8%{' '}
              <span className="font-normal text-slate-400">compared to last month</span>
            </div>
          </div>

          <div className="mt-6 flex h-24 items-end gap-2 border-b border-slate-100 pb-1">
            {[38, 55, 46, 69, 52, 78, 62, 88, 70, 96, 75, 84].map((h, i) => (
              <div key={i} className="flex flex-1 flex-col justify-end h-full">
                <div
                  className={`rounded-t-[4px] transition-all ${i === 9 ? 'bg-[#239653]' : 'bg-[#c9e8d2]'}`}
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>

          <div className="mt-2 flex justify-between text-[9px] text-slate-400">
            <span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-[#f6faf7] p-3">
              <div className="text-[10px] text-slate-400">Active financing</div>
              <div className="mt-1 text-sm font-extrabold text-[#17251e]">Rs. 780,000</div>
            </div>
            <div className="rounded-xl bg-[#f6faf7] p-3">
              <div className="text-[10px] text-slate-400">Settled</div>
              <div className="mt-1 text-sm font-extrabold text-[#17251e]">Rs. 420,000</div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Invoices Table */}
      <section className="mt-5 rounded-2xl border border-[#e8eee9] bg-white p-5 shadow-[0_2px_10px_rgba(20,50,35,.025)] sm:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="display text-[15px] font-extrabold text-[#17251e]">Recent invoices</h3>
            <p className="mt-1 text-[11px] text-slate-400">Track verification and financing status</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-2.5">
              <Filter size={13} className="text-slate-400" />
              <select
                value={filter}
                onChange={e => setFilter(e.target.value)}
                className="bg-transparent text-[11px] font-semibold outline-none"
              >
                <option>All</option>
                <option>Verified</option>
                <option>Financed</option>
                <option>Awaiting buyer</option>
                <option>Under review</option>
              </select>
            </div>
            <button
              onClick={() => navigate('/supplier/invoices')}
              className="flex h-9 items-center gap-1 rounded-lg bg-[#eff7f1] px-3 text-[11px] font-bold text-[#17633b]"
            >
              All invoices <ChevronRight size={13} />
            </button>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead>
              <tr className="border-y border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <th className="py-3 pl-2">Invoice</th>
                <th className="py-3">Buyer</th>
                <th className="py-3">Amount</th>
                <th className="py-3">Due date</th>
                <th className="py-3">Status</th>
                <th className="py-3 pr-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map(invoice => (
                <tr key={invoice.id} className="border-b border-slate-50 text-xs transition hover:bg-[#fbfdfb]">
                  <td className="py-4 pl-2 font-bold text-slate-700">
                    {invoice.id}
                    <div className="mt-1 text-[10px] font-normal text-slate-400">{invoice.date}</div>
                  </td>
                  <td className="py-4 font-medium text-slate-600">{invoice.buyer}</td>
                  <td className="py-4 font-bold text-slate-700">{invoice.amountFormatted || `Rs. ${invoice.amount?.toLocaleString()}`}</td>
                  <td className="py-4 text-slate-500">{invoice.due}</td>
                  <td className="py-4">
                    <StatusBadge value={invoice.status} />
                  </td>
                  <td className="py-4 pr-2 text-right">
                    <button
                      onClick={() => navigate(`/supplier/invoices/${invoice.id}`)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      title="View Details"
                    >
                      <Eye size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredInvoices.length === 0 && (
            <div className="py-10 text-center text-xs text-slate-400">No invoices match your search.</div>
          )}
        </div>
      </section>

      {/* Upload Modal with File + Form */}
      {showUpload && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
          onMouseDown={e => {
            if (e.target === e.currentTarget) setShowUpload(false);
          }}
        >
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#eaf7ee] text-[#17633b]">
                  <UploadCloud size={20} />
                </div>
                <h3 className="display mt-3 text-lg font-extrabold text-[#17251e]">Upload invoice for verification</h3>
                <p className="mt-1 text-xs text-slate-500">Submit an unpaid invoice for AI extraction and buyer confirmation.</p>
              </div>
              <button onClick={() => setShowUpload(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100">
                <X size={18} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="mt-4 flex w-full flex-col items-center rounded-xl border-2 border-dashed border-[#cfe3d5] bg-[#f8fcf9] px-4 py-6 text-center hover:bg-[#f1faf4] transition"
            >
              <UploadCloud size={26} className="text-[#25965a]" />
              <span className="mt-2 text-xs font-bold text-slate-700">
                {selectedFile ? selectedFile.name : 'Choose invoice document (PDF, PNG, JPG)'}
              </span>
              <span className="mt-0.5 text-[10px] text-slate-400">Drag and drop file here · Max 10 MB</span>
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                onChange={e => setSelectedFile(e.target.files?.[0] || null)}
              />
            </button>

            <div className="mt-4 space-y-3">
              <div>
                <label className="text-[11px] font-semibold text-slate-600 block mb-1">Invoice Number</label>
                <input
                  type="text"
                  placeholder="e.g. INV-2026-006"
                  value={uploadInvoiceNum}
                  onChange={e => setUploadInvoiceNum(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-[#25965a]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1">Buyer Organization</label>
                  <input
                    type="text"
                    value={uploadBuyer}
                    onChange={e => setUploadBuyer(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-[#25965a]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1">Total Amount (Rs)</label>
                  <input
                    type="number"
                    placeholder="e.g. 250000"
                    value={uploadAmount}
                    onChange={e => setUploadAmount(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-[#25965a]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-emerald-50 p-3 text-[10px] leading-4 text-emerald-800">
              <ShieldCheck size={13} className="mr-1 inline text-emerald-600" />
              Document SHA-256 hash will be generated upon upload to secure against duplication and tampered metadata.
            </div>

            <div className="mt-5 flex gap-2">
              <button
                onClick={() => setShowUpload(false)}
                className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleUploadSubmit}
                className="flex-1 rounded-xl bg-[#17633b] py-2.5 text-xs font-bold text-white hover:bg-[#124d2e] transition"
              >
                Submit Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
