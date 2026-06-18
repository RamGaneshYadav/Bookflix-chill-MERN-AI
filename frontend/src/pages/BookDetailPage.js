import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaHeart, FaBookmark, FaShoppingCart } from 'react-icons/fa';
import StarRating from '../components/StarRating';
import { getBookById, purchaseBook, favoriteBook, bookmarkBook, toggleCart, addReview, openBookPdf, downloadBookPdf } from '../services/book.service';
import { getSimilarBooks } from '../services/recommendation.service';
import { setUser } from '../store/store';

const BookDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [similarBooks, setSimilarBooks] = useState([]);
  const [similarLoading, setSimilarLoading] = useState(true);

  useEffect(() => {
    const loadBook = async () => {
      try {
        const response = await getBookById(id);
        setBook(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadBook();
  }, [id]);

  useEffect(() => {
    const loadSimilar = async () => {
      setSimilarLoading(true);
      try {
        const response = await getSimilarBooks(id);
        setSimilarBooks(response.data.similar || []);
      } catch (error) {
        console.error(error);
      } finally {
        setSimilarLoading(false);
      }
    };

    if (id) {
      loadSimilar();
    }
  }, [id]);

  const favoriteActive = auth.user?.favorites?.some((item) => (item._id?.toString() || item.toString()) === id);
  const bookmarkActive = auth.user?.bookmarks?.some((item) => (item._id?.toString() || item.toString()) === id);
  const cartActive = auth.user?.cart?.some((item) => (item._id?.toString() || item.toString()) === id);

  const handlePurchase = async () => {
    if (!auth.user) return navigate('/login');
    // redirect to checkout page where user fills address/payment
    navigate(`/checkout?bookId=${id}`);
  };

  const handleAction = async (endpoint, successText) => {
    if (!auth.user) {
      navigate('/login');
      return;
    }

    setMessage(null);
    try {
      if (endpoint === 'favorite') {
        await favoriteBook(id);
      } else if (endpoint === 'bookmark') {
        await bookmarkBook(id);
      } else if (endpoint === 'cart') {
        await toggleCart(id);
      } else {
        await addReview(id, {});
      }

      const updatedUser = { ...auth.user };
      if (endpoint === 'favorite') {
        updatedUser.favorites = favoriteActive
          ? (auth.user.favorites || []).filter((item) => (item._id?.toString() || item.toString()) !== id)
          : [...(auth.user.favorites || []), book];
      }
      if (endpoint === 'bookmark') {
        updatedUser.bookmarks = bookmarkActive
          ? (auth.user.bookmarks || []).filter((item) => (item._id?.toString() || item.toString()) !== id)
          : [...(auth.user.bookmarks || []), book];
      }
      if (endpoint === 'cart') {
        updatedUser.cart = cartActive
          ? (auth.user.cart || []).filter((item) => (item._id?.toString() || item.toString()) !== id)
          : [...(auth.user.cart || []), book];
      }
      dispatch(setUser({ user: updatedUser, token: auth.token }));
      setMessage(successText);

      if (endpoint === 'cart' && !cartActive) {
        navigate('/cart');
      }
    } catch (error) {
      setMessage(error?.response?.data?.message || 'Unable to complete action.');
    }
  };

  const handleReviewSubmit = async (event) => {
    event.preventDefault();
    if (!auth.user) {
      navigate('/login');
      return;
    }

    setIsSubmittingReview(true);
    setMessage(null);

    try {
      const response = await addReview(id, reviewForm);
      setBook((prev) => ({ ...prev, reviews: [response.data, ...(prev.reviews || [])] }));
      setReviewForm({ rating: 5, comment: '' });
      setMessage('Your review has been submitted.');
    } catch (error) {
      setMessage(error?.response?.data?.message || 'Unable to submit review.');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const handleStreamBook = async () => {
    if (!auth.user) {
      navigate('/login');
      return;
    }
    try {
      const filename = `${book.title || 'book'}.pdf`;
      await openBookPdf(id, filename);
    } catch (error) {
      const msg = error?.response?.data?.message || error?.message || 'Unable to open PDF. Please try again.';
      const remoteInfo = error?.response?.data?.remoteBody ? ` Source: ${error.response.data.remoteStatus || ''} ${error.response.data.remoteBody}` : '';
      setMessage(msg + remoteInfo);
      console.error(error);
    }
  };

  const handleDownloadBook = async () => {
    if (!auth.user) {
      navigate('/login');
      return;
    }
    try {
      const filename = `${book.title || 'book'}.pdf`;
      await downloadBookPdf(id, filename);
      setMessage('Download started...');
    } catch (error) {
      const msg = error?.response?.data?.message || error?.message || 'Unable to download PDF. Please try again.';
      const remoteInfo = error?.response?.data?.remoteBody ? ` Source: ${error.response.data.remoteStatus || ''} ${error.response.data.remoteBody}` : '';
      setMessage(msg + remoteInfo);
      console.error(error);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading book details...</div>;
  if (!book) return <div className="p-8 text-center">Book not found.</div>;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
        <div className="space-y-6">
          <img src={book.coverImage || 'https://via.placeholder.com/400x600'} alt={book.title} className="rounded-3xl shadow-2xl" />
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6">
            <h2 className="text-xl font-semibold text-white">Book actions</h2>
            <p className="mt-3 text-slate-400">Use these quick controls to favorite, bookmark, or add this title to your shopping cart.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => handleAction('favorite', 'Added to favorites')}
                className="inline-flex items-center justify-center gap-2 rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:border-cyan-400"
              >
                <FaHeart className="text-rose-400" /> Favorite
              </button>
              <button
                type="button"
                onClick={() => handleAction('bookmark', 'Bookmarked successfully')}
                className="inline-flex items-center justify-center gap-2 rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:border-cyan-400"
              >
                <FaBookmark className="text-cyan-400" /> Bookmark
              </button>
              <button
                type="button"
                onClick={() => handleAction('cart', 'Added to cart')}
                className="inline-flex items-center justify-center gap-2 rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:border-cyan-400"
              >
                <FaShoppingCart className="text-orange-400" /> Add to cart
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-sm uppercase tracking-[0.3em] text-cyan-400">{book.author}</span>
                <h1 className="mt-3 text-4xl font-bold text-white">{book.title}</h1>
                <p className="mt-4 max-w-3xl text-slate-300">{book.synopsis}</p>
              </div>
              <div className="rounded-3xl bg-slate-950 p-4 text-center">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Rating</p>
                <p className="mt-3 flex items-center justify-center gap-2 text-3xl font-bold text-white">
                  <StarRating rating={book.ratingAverage || 0} size={20} showNumber />
                </p>
                <p className="mt-2 text-sm text-slate-400">{book.ratingCount || 0} reviews</p>
                <div className="mt-4 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={handlePurchase}
                    disabled={isPurchasing}
                    className="inline-flex w-full items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50"
                  >
                    {isPurchasing ? 'Processing...' : auth.user ? 'Purchase book' : 'Login to purchase'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction('cart', 'Added to cart')}
                    className="inline-flex w-full items-center justify-center rounded-full border border-slate-700 bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-500"
                  >
                    {cartActive ? 'Remove from cart' : 'Add to cart'}
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
                <p className="text-sm text-slate-400">Price</p>
                <p className="mt-2 text-2xl font-semibold text-white">{book.price > 0 ? `${book.currency || 'INR'} ${book.price.toFixed(0)}` : 'Free'}</p>
                {book.priceINR > 0 ? <p className="mt-1 text-sm text-slate-400">INR {book.priceINR.toFixed(0)}</p> : null}
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
                <p className="text-sm text-slate-400">Format</p>
                <p className="mt-2 text-2xl font-semibold text-white">PDF / Stream</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
                <p className="text-sm text-slate-400">Pages</p>
                <p className="mt-2 text-2xl font-semibold text-white">{book.pageCount || '-'}</p>
              </div>
            </div>
            {book.pdfUrl ? (
              <div className="mt-6 space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleStreamBook}
                    className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                  >
                    {auth.user ? 'Read in browser' : 'Login to read'}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadBook}
                    className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-500"
                  >
                    {auth.user ? 'Download PDF' : 'Login to download'}
                  </button>
                </div>
                {(book.price > 0 || book.premium) ? (
                  <div>
                    <button
                      type="button"
                      onClick={handlePurchase}
                      disabled={isPurchasing}
                      className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50"
                    >
                      {isPurchasing ? 'Purchasing...' : auth.user ? 'Purchase book' : 'Login to purchase'}
                    </button>
                  </div>
                ) : null}
                {message ? <p className="text-sm text-slate-300">{message}</p> : null}
              </div>
            ) : null}
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6">
              <h2 className="text-xl font-semibold text-white">About this book</h2>
              <p className="mt-4 leading-7 text-slate-300">{book.description || book.synopsis}</p>
              <div className="mt-6 space-y-3 rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
                <h3 className="text-lg font-semibold text-white">Key details</h3>
                <p className="text-sm text-slate-400">Author: {book.author}</p>
                <p className="text-sm text-slate-400">Language: {book.language || 'English'}</p>
                <p className="text-sm text-slate-400">Published: {new Date(book.publicationDate).toLocaleDateString('en-IN')}</p>
                <p className="text-sm text-slate-400">Categories: {book.categories?.map((cat) => cat.name).join(', ') || 'General'}</p>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Similar books</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">More titles like this</h3>
                </div>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {similarLoading ? (
                  <div className="col-span-full rounded-3xl border border-slate-800 bg-slate-900/80 p-6 text-center text-slate-400">Loading similar books...</div>
                ) : similarBooks.length ? (
                  similarBooks.map((similar) => (
                    <button
                      type="button"
                      key={similar._id}
                      onClick={() => navigate(`/book/${similar._id}`)}
                      className="group flex w-full items-start gap-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-4 text-left transition hover:border-cyan-400/30 hover:bg-slate-950"
                    >
                      <div className="h-20 w-20 overflow-hidden rounded-3xl bg-slate-800">
                        {similar.coverImage ? (
                          <img src={similar.coverImage} alt={similar.title} className="h-full w-full object-cover" />
                        ) : (
                          <div className="flex h-full items-center justify-center text-xl text-cyan-300">B</div>
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{similar.title || 'Untitled'}</p>
                        <p className="mt-1 text-sm text-slate-400">{similar.author || 'Unknown author'}</p>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="col-span-full rounded-3xl border border-slate-800 bg-slate-900/80 p-6 text-center text-slate-400">No similar books found.</div>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6">
                <h2 className="text-xl font-semibold text-white">Share your review</h2>
                <form onSubmit={handleReviewSubmit} className="mt-4 space-y-4">
                  <div>
                    <label className="text-sm text-slate-400">Rating</label>
                    <select
                      value={reviewForm.rating}
                      onChange={(e) => setReviewForm((prev) => ({ ...prev, rating: Number(e.target.value) }))}
                      className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none"
                    >
                      {[5, 4, 3, 2, 1].map((rating) => (
                        <option key={rating} value={rating}>{rating} stars</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-slate-400">Comment</label>
                    <textarea
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm((prev) => ({ ...prev, comment: e.target.value }))}
                      rows={4}
                      className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none"
                      placeholder="Share your thoughts on the book"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmittingReview}
                    className="inline-flex w-full items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-50"
                  >
                    {isSubmittingReview ? 'Submitting...' : 'Submit review'}
                  </button>
                </form>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-white">Reviews</h2>
                  <span className="text-sm text-slate-400">{book.reviews?.length || 0} reviews</span>
                </div>
                <div className="mt-4 space-y-4">
                  {book.reviews?.length ? (
                    book.reviews.map((review) => (
                      <div key={review._id} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="font-semibold text-white">{review.user?.name || 'Reader'}</p>
                          <span className="text-sm text-slate-400"><StarRating rating={review.rating} size={14} /></span>
                        </div>
                        <p className="mt-2 text-sm text-slate-300">{review.comment || 'No comment provided.'}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-400">No reviews yet. Be the first to share your thoughts.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailPage;
