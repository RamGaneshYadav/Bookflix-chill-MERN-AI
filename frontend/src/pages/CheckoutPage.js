import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Layout from '../components/Layout';
import { getBookById, purchaseBook } from '../services/book.service';
import { useSelector } from 'react-redux';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const bookId = params.get('bookId');
  const auth = useSelector((s) => s.auth);

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [address, setAddress] = useState({ name: '', line1: '', city: '', postal: '' });
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const load = async () => {
      if (!bookId) return setLoading(false);
      try {
        const res = await getBookById(bookId);
        setBook(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [bookId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!auth.user) return navigate('/login');
    setProcessing(true);
    setMessage(null);
    try {
      // In a real app you'd create a payment intent here. For now call purchase endpoint.
      await purchaseBook(bookId);
      setMessage('Purchase complete. Redirecting to dashboard...');
      setTimeout(() => navigate('/dashboard'), 1400);
    } catch (err) {
      setMessage(err?.response?.data?.message || 'Payment failed');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading checkout...</div>;
  if (!book) return <div className="p-8 text-center">Book not found.</div>;

  return (
    <Layout>
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="mb-6">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Checkout</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">Complete your purchase</h1>
          <p className="mt-2 text-slate-400">Fill delivery address and payment details to finish buying this title.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
            <h2 className="text-lg font-semibold text-white">Order</h2>
            <div className="mt-4 flex items-center gap-4">
              <img src={book.coverImage} alt={book.title} className="h-24 w-16 rounded-2xl object-cover" />
              <div>
                <p className="font-semibold text-white">{book.title}</p>
                <p className="text-sm text-slate-400">{book.author}</p>
                <p className="mt-2 text-sm text-slate-400">{book.price > 0 ? `${book.currency || 'INR'} ${book.price}` : 'Free'}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
            <h2 className="text-lg font-semibold text-white">Shipping & Payment</h2>
            <div className="mt-4 space-y-3">
              <input value={address.name} onChange={(e) => setAddress((p) => ({ ...p, name: e.target.value }))} placeholder="Full name" className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-2 text-white" />
              <input value={address.line1} onChange={(e) => setAddress((p) => ({ ...p, line1: e.target.value }))} placeholder="Address line 1" className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-2 text-white" />
              <div className="flex gap-2">
                <input value={address.city} onChange={(e) => setAddress((p) => ({ ...p, city: e.target.value }))} placeholder="City" className="flex-1 rounded-2xl border border-slate-700 bg-slate-900 px-4 py-2 text-white" />
                <input value={address.postal} onChange={(e) => setAddress((p) => ({ ...p, postal: e.target.value }))} placeholder="Postal code" className="w-28 rounded-2xl border border-slate-700 bg-slate-900 px-4 py-2 text-white" />
              </div>
              <div>
                <label className="text-sm text-slate-400">Card details (test)</label>
                <input placeholder="Card number" className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-2 text-white" />
              </div>
              <button type="submit" disabled={processing} className="mt-3 w-full rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950">
                {processing ? 'Processing...' : `Pay ${book.price > 0 ? `${book.currency || 'INR'} ${book.price}` : 'Free'}`}
              </button>
              {message && <p className="mt-2 text-sm text-cyan-300">{message}</p>}
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default CheckoutPage;
