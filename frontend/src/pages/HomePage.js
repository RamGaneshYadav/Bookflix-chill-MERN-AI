import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getBooks, getFeaturedBooks, getBookSections } from '../services/book.service';
import Layout from '../components/Layout';
import CarouselSection from '../components/CarouselSection';
import BookCard from '../components/BookCard';
import LoadingSkeleton from '../components/LoadingSkeleton';

const HomePage = () => {
  const auth = useSelector((state) => state.auth);
  const [books, setBooks] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bookRes, featuredRes, sectionRes] = await Promise.all([
          getBooks('limit=12'),
          getFeaturedBooks(),
          getBookSections(),
        ]);
        setBooks(bookRes.data.books || []);
        setFeatured(featuredRes.data.featured || []);
        setSections(sectionRes.data.sections || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <Layout>
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_40%)] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] items-center">
            <div className="space-y-8">
              <div className="max-w-2xl space-y-4">
                <span className="inline-flex rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-semibold uppercase tracking-[0.4em] text-cyan-300">Modern Reading, Indian Pricing</span>
                <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl">Find your next favourite read with instant access, reviews, and curated collections.</h1>
                <p className="max-w-xl text-lg text-slate-300">Explore a modern homepage designed for discovery: trending fiction, technical books, and premium digital reading experiences priced in INR.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 text-center">
                  <p className="text-sm text-slate-400">Favorites</p>
                  <p className="mt-3 text-3xl font-semibold text-white">Save books</p>
                  <p className="mt-2 text-sm text-slate-400">Keep your top picks close and access them later from your dashboard.</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 text-center">
                  <p className="text-sm text-slate-400">Bookmarks</p>
                  <p className="mt-3 text-3xl font-semibold text-white">Resume anytime</p>
                  <p className="mt-2 text-sm text-slate-400">Bookmark pages, chapters, and books for a faster reading journey.</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 text-center">
                  <p className="text-sm text-slate-400">Cart</p>
                  <p className="mt-3 text-3xl font-semibold text-white">Buy with ease</p>
                  <p className="mt-2 text-sm text-slate-400">Add premium selections to your cart and checkout quickly in INR.</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {auth.user?.role === 'admin' && (
                  <Link to="/admin" className="rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20">Admin Dashboard</Link>
                )}
                <Link to="/recommendations" className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">Recommendations</Link>
                <Link to="/subscription" className="rounded-full border border-slate-700 bg-slate-900/90 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400">Subscription</Link>
              </div>
            </div>
            <div className="rounded-[2rem] border border-slate-800 bg-slate-950/80 p-8 shadow-2xl">
              <div className="space-y-5">
                <div className="rounded-3xl bg-slate-900/80 p-6">
                  <p className="text-sm text-slate-400 uppercase tracking-[0.35em]">Top picks today</p>
                  <h2 className="mt-4 text-3xl font-semibold text-white">Trending books, curated for you</h2>
                  <p className="mt-3 text-slate-300">Browse the latest arrival of premium and free titles with in-app reviews, ratings, and fast access.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5">
                    <p className="text-sm text-slate-400">Best rated</p>
                    <p className="mt-3 text-2xl font-semibold text-white">4.9+</p>
                  </div>
                  <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5">
                    <p className="text-sm text-slate-400">Instant access</p>
                    <p className="mt-3 text-2xl font-semibold text-white">Stream & download</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {loading ? (
        <LoadingSkeleton />
      ) : (
        <>
          <CarouselSection title="Trending Now" books={books} />
          <CarouselSection title="Featured Collections" books={featured} />
          {sections.map((section) => (
            <div key={section.title} className="space-y-4 px-4 py-8 sm:px-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">{section.title}</h2>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-slate-400">{section.books.length} titles</span>
                  <Link to="/books" className="text-sm text-cyan-400 hover:underline">View all</Link>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {section.books.map((book) => (
                  <BookCard key={book._id} book={book} />
                ))}
              </div>
            </div>
          ))}
        </>
      )}
    </Layout>
  );
};

export default HomePage;
