import { Link, useNavigate } from 'react-router-dom';
import { FaHeart, FaBookmark, FaShoppingCart, FaThumbsUp } from 'react-icons/fa';
import StarRating from './StarRating';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import { favoriteBook, bookmarkBook, toggleCart, likeBook } from '../services/book.service';
import { setUser } from '../store/store';
import { getProfile } from '../services/user.service';

const BookCard = ({ book }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const [msg, setMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  const isBookInList = (list) => {
    if (!list || !book?._id) return false;
    return list.some((item) => {
      if (!item) return false;
      const itemId = item._id?.toString() || item.toString();
      return itemId === book._id.toString();
    });
  };

  const favoriteActive = isBookInList(auth.user?.favorites);
  const bookmarkActive = isBookInList(auth.user?.bookmarks);
  const cartActive = isBookInList(auth.user?.cart);

  const handleAction = async (endpoint, activeText, inactiveText) => {
    if (!auth.user) {
      navigate('/login');
      return;
    }
    setLoading(true);
    setMsg(null);
    try {
      let didRefresh = false;
      let refreshedData = null;

      if (endpoint === 'favorite') {
        await favoriteBook(book._id);
        // refresh profile to pick up notifications and latest lists
        const profileResp = await getProfile();
        if (profileResp?.data) {
          didRefresh = true;
          refreshedData = profileResp.data;
        }
      } else if (endpoint === 'bookmark') {
        await bookmarkBook(book._id);
      } else if (endpoint === 'cart') {
        await toggleCart(book._id);
      } else if (endpoint === 'like') {
        await likeBook(book._id);
      }

      const updatedUser = { ...auth.user };
      if (endpoint === 'favorite') {
        // if we refreshed the profile above, avoid double optimistic update
        if (!auth.user || !auth.user._id) {
          updatedUser.favorites = favoriteActive
            ? (auth.user.favorites || []).filter((item) => (item._id?.toString() || item.toString()) !== book._id.toString())
            : [...(auth.user.favorites || []), book];
        } else {
          // profile refreshed already set the user; keep existing updatedUser
        }
      }
      if (endpoint === 'bookmark') {
        updatedUser.bookmarks = bookmarkActive
          ? (auth.user.bookmarks || []).filter((item) => (item._id?.toString() || item.toString()) !== book._id.toString())
          : [...(auth.user.bookmarks || []), book];
      }
      if (endpoint === 'cart') {
        updatedUser.cart = cartActive
          ? (auth.user.cart || []).filter((item) => (item._id?.toString() || item.toString()) !== book._id.toString())
          : [...(auth.user.cart || []), book];
      }
      if (didRefresh && refreshedData) {
        dispatch(setUser({ user: refreshedData, token: auth.token }));
      } else {
        dispatch(setUser({ user: updatedUser, token: auth.token }));
      }
      const isActive = endpoint === 'favorite' ? favoriteActive : endpoint === 'bookmark' ? bookmarkActive : endpoint === 'cart' ? cartActive : false;
      setMsg(isActive ? inactiveText : activeText);
      if (endpoint === 'cart' && !isActive) {
        navigate('/cart');
      }
      setTimeout(() => setMsg(null), 2000);
    } catch (err) {
      setMsg(err?.response?.data?.message || 'Action failed');
      setTimeout(() => setMsg(null), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 shadow-glow transition hover:-translate-y-1 hover:shadow-xl">
      <Link to={`/book/${book._id}`} className="relative block h-64 w-full overflow-hidden bg-slate-800">
        <img src={book.coverImage || 'https://via.placeholder.com/400x600'} alt={book.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col justify-between space-y-2 px-4 py-4">
        <div>
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-400">{book.author}</p>
            <span className="rounded-full bg-slate-800 px-2 py-1 text-xs font-semibold text-emerald-300">
              {book.price && book.price > 0
                ? `${book.currency || 'INR'} ${book.price.toFixed(0)}`
                : 'Free'}
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between gap-4">
            <span className="text-xs text-slate-400">{book.likes ?? 0} likes</span>
            <span className="text-xs text-slate-400 flex items-center gap-2">{book.ratingAverage ? <StarRating rating={book.ratingAverage} showNumber /> : 'No rating'}</span>
          </div>
          <h3 className="mt-3 text-lg font-semibold text-white">{book.title}</h3>
          <p className="line-clamp-2 text-sm text-slate-400">{book.synopsis}</p>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleAction('favorite', 'Added to favorites', 'Removed from favorites')}
              className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold ${favoriteActive ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-200 hover:border-cyan-400'}`}
              disabled={loading}
            >
              <FaHeart className={favoriteActive ? 'text-white' : 'text-rose-400'} />
              {favoriteActive ? 'Unfavorite' : 'Favorite'}
            </button>
            <button
              onClick={() => handleAction('bookmark', 'Bookmarked', 'Removed bookmark')}
              className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold ${bookmarkActive ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-200 hover:border-cyan-400'}`}
              disabled={loading}
            >
              <FaBookmark className={bookmarkActive ? 'text-slate-950' : 'text-cyan-400'} />
              {bookmarkActive ? 'Unbookmark' : 'Bookmark'}
            </button>
            <button
              onClick={() => handleAction('like', 'You liked this book', 'You unliked this book')}
              className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-3 py-2 text-xs text-slate-200 hover:border-cyan-400"
              disabled={loading}
            >
              <FaThumbsUp className="text-sky-400" />
            </button>
            <button
              onClick={() => handleAction('cart', 'Added to cart', 'Removed from cart')}
              className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold ${cartActive ? 'bg-orange-500 text-slate-950' : 'bg-slate-800 text-slate-200 hover:border-cyan-400'}`}
              disabled={loading}
            >
              <FaShoppingCart className={cartActive ? 'text-slate-950' : 'text-orange-400'} />
              {cartActive ? 'Remove' : 'Cart'}
            </button>
          </div>
          <div className="text-xs text-slate-400">{msg}</div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
