import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getHybridRecommendations } from '../services/recommendation.service';

const RecommendationsPage = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoading(true);
      try {
        const response = await getHybridRecommendations();
        setRecommendations(response.data.feed || []);
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load recommendations.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-col gap-4 rounded-[32px] border border-slate-800 bg-slate-950/80 p-8 shadow-2xl shadow-cyan-500/10">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">AI recommendations</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">Personalized book feed</h1>
          <p className="mt-3 max-w-2xl text-slate-400">Explore a curated selection of books chosen for your reading preferences. All recommendations are pulled from the backend AI feed.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/dashboard"
            className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:border-cyan-400 hover:bg-cyan-500/15"
          >
            Back to dashboard
          </Link>
          <a
            href="/books"
            className="rounded-full border border-slate-700 bg-slate-900/90 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500"
          >
            Browse all books
          </a>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {loading && <div className="col-span-full rounded-3xl border border-slate-800 bg-slate-900/80 p-8 text-center text-slate-400">Loading recommendations...</div>}
        {error && <div className="col-span-full rounded-3xl border border-rose-500/50 bg-rose-500/10 p-8 text-center text-rose-200">{error}</div>}
        {!loading && !recommendations.length && !error && (
          <div className="col-span-full rounded-3xl border border-slate-800 bg-slate-900/80 p-8 text-center text-slate-400">
            No recommendations available yet. Add favorites or read more books to improve your feed.
          </div>
        )}

        {recommendations.map((book) => (
          <article key={book._id} className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 p-5 transition hover:-translate-y-1 hover:border-cyan-400/30">
            <div className="h-56 overflow-hidden rounded-3xl bg-slate-900">
              {book.coverImage ? (
                <img src={book.coverImage} alt={book.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              ) : (
                <div className="flex h-full items-center justify-center text-3xl text-cyan-300">B</div>
              )}
            </div>
            <div className="mt-5 space-y-3">
              <p className="text-sm font-semibold text-white">{book.title || 'Untitled book'}</p>
              <p className="text-sm text-slate-400">{book.author || 'Unknown author'}</p>
              <p className="text-sm text-cyan-300">{book.tags?.[0] || book.categories?.[0]?.name || 'Recommended'}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  to={`/book/${book._id}`}
                  className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                >
                  View book
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default RecommendationsPage;
