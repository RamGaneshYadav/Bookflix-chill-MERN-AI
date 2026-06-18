import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Layout from '../components/Layout';
import StarRating from '../components/StarRating';
import { setUser } from '../store/store';
import { getProfile, getCart, checkoutCart } from '../services/user.service';
import { toggleCart } from '../services/book.service';

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth);
  const [cartItems, setCartItems] = useState(auth.user?.cart || []);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const refreshProfile = async () => {
    try {
      const response = await getProfile();
      dispatch(setUser({ user: response.data, token: auth.token }));
      setCartItems(response.data.cart || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const loadCart = async () => {
      setLoading(true);
      try {
        if (auth.user?.cart?.length) {
          setCartItems(auth.user.cart);
        } else {
          const res = await getCart();
          setCartItems(res.data.cart || []);
        }
      } catch (error) {
        console.error(error);
        setCartItems([]);
      } finally {
        setLoading(false);
      }
    };
    loadCart();
  }, [auth.user]);

  const total = cartItems.reduce((sum, item) => sum + (item.price || 0), 0);

  const handleRemove = async (bookId) => {
    setMessage(null);
    try {
      await toggleCart(bookId);
      await refreshProfile();
      setMessage('Removed item from cart.');
    } catch (error) {
      setMessage(error?.response?.data?.message || 'Unable to remove item.');
    }
  };

  const handleCheckout = async () => {
    if (!cartItems.length) return;
    setCheckoutLoading(true);
    setMessage(null);
    try {
      const response = await checkoutCart();
      await refreshProfile();
      setMessage(response.data.message || 'Checkout completed successfully.');
      navigate('/dashboard');
    } catch (error) {
      setMessage(error?.response?.data?.message || 'Checkout failed.');
    } finally {
      setCheckoutLoading(false);
    }
  };

  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Shopping cart</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Your purchase summary</h1>
            <p className="mt-2 text-slate-400">Review selected books, remove items, or checkout instantly.</p>
          </div>
          <div className="rounded-3xl border border-cyan-500/20 bg-slate-950/80 px-5 py-4 text-right shadow-xl shadow-cyan-500/10">
            <p className="text-sm text-slate-400">Items in cart</p>
            <p className="mt-2 text-3xl font-semibold text-white">{cartItems.length}</p>
          </div>
        </div>

        {loading ? (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 text-center text-slate-400">Loading cart...</div>
        ) : cartItems.length === 0 ? (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-12 text-center text-slate-400">
            Your cart is empty. Browse books and add the best discoveries to your checkout.
          </div>
        ) : (
          <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
            <div className="space-y-4">
              {cartItems.map((book) => (
                <div key={book._id} className="rounded-3xl border border-slate-800 bg-slate-950/90 p-5 shadow-inner shadow-slate-950/20">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-center gap-4">
                      <img src={book.coverImage || 'https://via.placeholder.com/160x240'} alt={book.title} className="h-28 w-20 rounded-3xl object-cover" />
                      <div>
                        <h2 className="text-lg font-semibold text-white">{book.title}</h2>
                        <p className="mt-1 text-sm text-slate-400">{book.author || 'Unknown author'}</p>
                        <p className="mt-2 text-sm text-slate-400">{book.ratingAverage ? <span className="inline-flex items-center gap-2"><StarRating rating={book.ratingAverage} size={14} showNumber /> • {book.ratingCount || 0} reviews</span> : 'Unrated'}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-start gap-3 sm:items-end">
                      <p className="text-2xl font-semibold text-white">{book.price > 0 ? `${book.currency || 'INR'} ${book.price.toFixed(0)}` : 'Free'}</p>
                      <button
                        type="button"
                        onClick={() => handleRemove(book._id)}
                        className="rounded-full border border-rose-500 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-300 transition hover:bg-rose-500/20"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6 shadow-xl shadow-slate-950/20">
              <h2 className="text-xl font-semibold text-white">Cart summary</h2>
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>Books</span>
                  <span>{cartItems.length}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>Delivery</span>
                  <span>Free</span>
                </div>
                <div className="flex items-center justify-between text-base font-semibold text-white">
                  <span>Total</span>
                  <span>{`INR ${total.toFixed(0)}`}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCheckout}
                disabled={checkoutLoading}
                className="mt-6 w-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01] disabled:opacity-50"
              >
                {checkoutLoading ? 'Completing checkout...' : 'Checkout securely'}
              </button>
              {message && <p className="mt-4 text-sm text-cyan-300">{message}</p>}
            </aside>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CartPage;
