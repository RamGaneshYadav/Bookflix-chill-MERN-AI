import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser } from '../store/store';
import { login as loginService } from '../services/auth.service';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginService({ email, password });
      const { user, token } = res.data;
      dispatch(setUser({ user, token }));
      navigate(user?.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/95 p-8 shadow-xl">
        <h2 className="text-3xl font-semibold text-white">Welcome back</h2>
        <p className="mt-2 text-slate-400">Sign in to continue exploring your reading universe.</p>
        {error && <p className="mt-4 rounded-lg bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</p>}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <label className="block">
              <span className="text-slate-300">Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400" />
            </label>
            <label className="block">
              <span className="text-slate-300">Password</span>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400" />
            </label>
          </div>
          <button type="submit" className="w-full rounded-full bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">Sign In</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          New here? <Link to="/register" className="text-cyan-400 hover:underline">Create an account</Link> • <Link to="/forgot-password" className="text-cyan-400 hover:underline">Forgot password?</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
