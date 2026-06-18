import { Link } from 'react-router-dom';

const SubscriptionSuccessPage = () => (
  <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
    <div className="rounded-[32px] border border-slate-800 bg-slate-950/90 p-12 shadow-2xl shadow-cyan-500/10">
      <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Subscription success</p>
      <h1 className="mt-5 text-4xl font-semibold text-white">Your subscription is active</h1>
      <p className="mt-4 text-slate-400">Thank you for subscribing. You can now enjoy premium features, AI-powered recommendations, and faster reading updates.</p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          to="/dashboard"
          className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Go to dashboard
        </Link>
        <Link
          to="/books"
          className="rounded-full border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400"
        >
          Continue browsing
        </Link>
      </div>
    </div>
  </div>
);

export default SubscriptionSuccessPage;
