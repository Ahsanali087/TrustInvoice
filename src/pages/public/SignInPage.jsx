import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ShieldCheck, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function SignInPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.email || !form.password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);
    // Simulate a small network delay
    await new Promise((r) => setTimeout(r, 600));

    const result = signIn(form.email, form.password);
    setLoading(false);

    if (result.success) {
      navigate(`/${result.role}`);
    } else {
      setError(result.message || 'Invalid credentials. Please try again.');
    }
  };

  // Demo credentials helper
  const demoAccounts = [
    { label: 'Supplier', email: 'ahsan@ahsantraders.pk', role: 'supplier' },
    { label: 'Buyer', email: 'procurement@abctrading.com', role: 'buyer' },
    { label: 'Lender', email: 'invest@apexcapital.org', role: 'lender' },
    { label: 'Admin', email: 'admin@trustinvoice.network', role: 'admin' },
  ];

  const fillDemo = (email) => {
    setForm({ email, password: 'password123' });
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#F3F7F5] flex flex-col">
      {/* Top bar */}
      <nav className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <ShieldCheck size={22} className="text-[#25965A]" />
          <span className="text-[15px] font-extrabold tracking-tight text-[#153F2C]">TRUSTINVOICE</span>
        </Link>
        <span className="text-sm text-slate-500">
          No account?{' '}
          <Link to="/register" className="font-semibold text-[#25965A] hover:underline">
            Sign up
          </Link>
        </span>
      </nav>

      {/* Main card */}
      <div className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
            {/* Header */}
            <div className="mb-7 text-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e8f5ec] mb-4">
                <ShieldCheck size={24} className="text-[#25965A]" />
              </div>
              <h1 className="text-2xl font-extrabold text-[#153F2C] tracking-tight">Welcome back</h1>
              <p className="mt-1 text-sm text-slate-500">Sign in to your TrustInvoice account</p>
            </div>

            {/* Error banner */}
            {error && (
              <div className="mb-5 flex items-center gap-2 rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
                <AlertCircle size={15} className="shrink-0" />
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-[#17251e] placeholder:text-slate-400 outline-none focus:border-[#25965A] focus:bg-white transition"
                />
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-600">Password</label>
                  <button
                    type="button"
                    className="text-xs text-[#25965A] font-medium hover:underline"
                    onClick={() => setError('Password reset is not implemented in demo mode.')}
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 pr-10 text-sm text-[#17251e] placeholder:text-slate-400 outline-none focus:border-[#25965A] focus:bg-white transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#25965A] py-2.5 text-sm font-bold text-white hover:bg-[#1e7a49] transition disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    Signing in…
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-xs text-slate-400">Demo accounts — click to fill</span>
              </div>
            </div>

            {/* Demo account pills */}
            <div className="grid grid-cols-2 gap-2">
              {demoAccounts.map((acc) => (
                <button
                  key={acc.role}
                  type="button"
                  onClick={() => fillDemo(acc.email)}
                  className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-left hover:border-[#25965A] hover:bg-[#f0faf4] transition"
                >
                  <div className="text-xs font-bold text-[#153F2C]">{acc.label}</div>
                  <div className="text-[10px] text-slate-400 truncate">{acc.email}</div>
                </button>
              ))}
            </div>

            <p className="mt-5 text-center text-xs text-slate-400">
              Demo password for all accounts:{' '}
              <span className="font-semibold text-slate-600">password123</span>
            </p>
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            New to TrustInvoice?{' '}
            <Link to="/register" className="font-semibold text-[#25965A] hover:underline">
              Create a free account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
