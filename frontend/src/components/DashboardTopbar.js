import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSearch, FaBell, FaRobot, FaMoon, FaSun } from 'react-icons/fa';

const DashboardTopbar = ({ theme, onToggleTheme }) => {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const query = search.trim();
    if (query.length === 0) {
      navigate('/books');
      return;
    }
    navigate(`/books?q=${encodeURIComponent(query)}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="rounded-[32px] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-cyan-500/5 backdrop-blur-xl"
    >
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">AI command center</p>
          <h1 className="text-3xl font-semibold text-white">Welcome back, <span className="text-cyan-300">{theme === 'dark' ? 'Night Reader' : 'Book Explorer'}</span></h1>
          <p className="max-w-2xl text-sm text-slate-400">Explore the latest AI recommendations, track your reading momentum, and continue the story where you left off.</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-[1fr_auto] xl:grid-cols-[1fr_auto_auto]">
          <form onSubmit={handleSearchSubmit} className="relative block overflow-hidden rounded-3xl border border-slate-900/70 bg-slate-950/70 shadow-inner shadow-slate-950/20 transition focus-within:border-cyan-400/50">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search books, authors, or AI prompts"
              className="w-full bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-cyan-500/15 p-2 text-cyan-300 transition hover:bg-cyan-500/25">
              <FaSearch />
            </button>
          </form>

          <button type="button" className="inline-flex items-center justify-center rounded-3xl border border-slate-900/70 bg-slate-950/80 px-4 py-3 text-slate-200 transition hover:border-cyan-400/50 hover:bg-slate-900/90">
            <FaBell className="mr-2 text-cyan-300" /> Alerts
          </button>

          <div className="flex flex-wrap gap-3">
            <Link to="/recommendations" className="inline-flex items-center justify-center rounded-3xl border border-slate-900/70 bg-slate-950/80 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50 hover:bg-slate-900/90">Recommendations</Link>
            <Link to="/subscription" className="inline-flex items-center justify-center rounded-3xl border border-slate-900/70 bg-slate-950/80 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50 hover:bg-slate-900/90">Subscription</Link>
          </div>

          <div className="inline-flex items-center gap-3 rounded-3xl border border-slate-900/70 bg-slate-950/80 px-4 py-3 text-slate-200 shadow-sm shadow-cyan-500/10">
            <button type="button" onClick={onToggleTheme} className="rounded-2xl bg-slate-900/70 p-2 text-cyan-300 transition hover:bg-cyan-500/10">
              {theme === 'dark' ? <FaMoon /> : <FaSun />}
            </button>
            <button type="button" className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-[1.01]">
              <FaRobot /> AI Assist
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardTopbar;
