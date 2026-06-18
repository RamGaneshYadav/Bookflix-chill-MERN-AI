import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCheckoutSession, getAvailablePlans } from '../services/payment.service';

const SubscriptionPage = () => {
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPlans = async () => {
      setLoading(true);
      try {
        const response = await getAvailablePlans();
        setPlans(response.data.plans || []);
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load subscription plans.');
      } finally {
        setLoading(false);
      }
    };

    loadPlans();
  }, []);

  const handleSubscribe = async (planId) => {
    setCheckoutLoading(planId);
    setError(null);
    try {
      const response = await createCheckoutSession({ planId });
      const redirectUrl = response.data?.url;
      if (redirectUrl) {
        window.location.href = redirectUrl;
        return;
      }
      setError('Unable to create checkout session. Please try again later.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Checkout failed.');
    } finally {
      setCheckoutLoading(null);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 rounded-[32px] border border-slate-800 bg-slate-950/80 p-8 shadow-2xl shadow-cyan-500/10">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Membership</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Subscription plans</h1>
        <p className="mt-3 max-w-2xl text-slate-400">Choose a plan to unlock premium reading features, updates, and AI-powered recommendations.</p>
      </div>

      {loading && <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 text-center text-slate-400">Loading plans...</div>}
      {error && <div className="rounded-3xl border border-rose-500/50 bg-rose-500/10 p-8 text-center text-rose-200">{error}</div>}

      <div className="grid gap-6 md:grid-cols-2">
        {plans.map((plan) => (
          <div key={plan._id} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-lg shadow-cyan-500/5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">{plan.frequency || 'Monthly'}</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">{plan.planName}</h2>
              </div>
              <p className="text-3xl font-bold text-white">{plan.currency || 'INR'} {plan.price?.toFixed(0)}</p>
            </div>

            <p className="mt-4 text-slate-400">{plan.features?.length ? `${plan.features.length} premium features included` : 'Unlock premium reading experiences.'}</p>

            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              {(plan.features || []).map((feature, index) => (
                <li key={index} className="rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3">{feature}</li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => handleSubscribe(plan._id)}
              disabled={checkoutLoading === plan._id}
              className="mt-8 w-full rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {checkoutLoading === plan._id ? 'Starting checkout...' : 'Subscribe now'}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 text-slate-300">
        <h2 className="text-xl font-semibold text-white">Need help?</h2>
        <p className="mt-3 text-sm">If Stripe checkout does not redirect automatically, refresh the page or try again. After payment you will be returned to the Bookflix subscription status page.</p>
        <button
          type="button"
          onClick={() => navigate('/subscription/success')}
          className="mt-5 rounded-full border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 hover:border-cyan-400"
        >
          Simulate success page
        </button>
      </div>
    </div>
  );
};

export default SubscriptionPage;
