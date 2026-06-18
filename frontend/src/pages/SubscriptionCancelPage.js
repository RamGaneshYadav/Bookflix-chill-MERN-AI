import { Link } from 'react-router-dom';

const SubscriptionCancelPage = () => (
  <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
    <div className="rounded-[32px] border border-slate-800 bg-slate-950/90 p-12 shadow-2xl shadow-rose-500/10">
      <p className="text-sm uppercase tracking-[0.35em] text-rose-300">Subscription canceled</p>
      <h1 className="mt-5 text-4xl font-semibold text-white">Checkout canceled</h1>
      <p className="mt-4 text-slate-400">Your subscription checkout was canceled. You can return to the plan page to try again.</p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          to="/subscription"
          className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Choose another plan
        </Link>
        <Link
          to="/dashboard"
          className="rounded-full border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400"
        >
          Go to dashboard
        </Link>
      </div>
    </div>
  </div>
);

export default SubscriptionCancelPage;
