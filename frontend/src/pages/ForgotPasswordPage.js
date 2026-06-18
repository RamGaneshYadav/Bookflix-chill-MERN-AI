import { useState } from 'react';
import { forgotPassword } from '../services/auth.service';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    try {
      const res = await forgotPassword({ email });
      setMessage(res.data.message || 'If your email exists, a reset link was sent.');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to send reset email');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/95 p-8 shadow-xl">
        <h2 className="text-2xl font-semibold text-white">Forgot password</h2>
        <p className="mt-2 text-slate-400">Enter your account email to receive password reset instructions.</p>
        {message && <p className="mt-4 rounded-lg bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{message}</p>}
        {error && <p className="mt-4 rounded-lg bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</p>}
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-slate-300">Email</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400" />
          </label>
          <button type="submit" className="w-full rounded-full bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">Send reset link</button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
