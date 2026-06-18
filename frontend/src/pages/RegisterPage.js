import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/auth.service';

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user', adminCode: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      setMessage('Registration successful. Verify your email to continue.');
      setError('');
      setTimeout(() => navigate('/login'), 2500);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/95 p-8 shadow-xl">
        <h2 className="text-3xl font-semibold text-white">Create your account</h2>
        <p className="mt-2 text-slate-400">Join Bookflix & Chill for personalized book recommendations and premium reading features.</p>
        {message && <p className="mt-4 rounded-lg bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{message}</p>}
        {error && <p className="mt-4 rounded-lg bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</p>}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <label className="block">
              <span className="text-slate-300">Name</span>
              <input name="name" value={form.name} onChange={handleChange} required className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400" />
            </label>
            <label className="block">
              <span className="text-slate-300">Email</span>
              <input name="email" type="email" value={form.email} onChange={handleChange} required className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400" />
            </label>
            <label className="block">
              <span className="text-slate-300">Password</span>
              <input name="password" type="password" value={form.password} onChange={handleChange} required className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400" />
            </label>
            <label className="block">
              <span className="text-slate-300">Account Type</span>
              <select name="role" value={form.role} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400">
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </label>
            {form.role === 'admin' && (
              <label className="block">
                <span className="text-slate-300">Admin Registration Code</span>
                <input name="adminCode" type="password" value={form.adminCode} onChange={handleChange} required className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400" placeholder="Enter admin code" />
              </label>
            )}
          </div>
          <button type="submit" className="w-full rounded-full bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">Sign Up</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          Already a member? <Link to="/login" className="text-cyan-400 hover:underline">Login now</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
