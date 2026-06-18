import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getBooks, searchBooks } from '../services/book.service';
import Layout from '../components/Layout';
import BookCard from '../components/BookCard';

const BooksPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const routeParams = new URLSearchParams(location.search);
  const category = routeParams.get('category') || '';
  const searchQuery = routeParams.get('q') || '';
  const searchDebounce = useRef(null);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(searchQuery);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [appliedMin, setAppliedMin] = useState('');
  const [appliedMax, setAppliedMax] = useState('');

  useEffect(() => {
    setSearchTerm(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        let res;
        if (searchQuery) {
          res = await searchBooks(searchQuery);
        } else if (category) {
          res = await getBooks(`limit=200&category=${encodeURIComponent(category)}`);
        } else {
          res = await getBooks('limit=200');
        }
        setBooks(res.data.books || []);
      } catch (err) {
        console.error(err);
        setBooks([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [category, searchQuery]);

  const filtered = books.filter((b) => {
    if (appliedMin !== '' && b.price < Number(appliedMin)) return false;
    if (appliedMax !== '' && b.price > Number(appliedMax)) return false;
    return true;
  });

  const handleSearch = (event) => {
    event.preventDefault();
    if (searchDebounce.current) clearTimeout(searchDebounce.current);
    const value = searchTerm.trim();
    if (value.length === 0) {
      navigate('/books');
      return;
    }
    navigate(`/books?q=${encodeURIComponent(value)}`);
  };

  const handleSearchInput = (value) => {
    setSearchTerm(value);
    if (searchDebounce.current) clearTimeout(searchDebounce.current);
    searchDebounce.current = setTimeout(() => {
      if (value.trim().length > 0) {
        navigate(`/books?q=${encodeURIComponent(value.trim())}`);
      } else {
        navigate('/books');
      }
    }, 500);
  };

  const handleApplyFilters = () => {
    setAppliedMin(minPrice);
    setAppliedMax(maxPrice);
  };

  const handleClear = () => {
    setSearchTerm('');
    setAppliedMin('');
    setAppliedMax('');
    setMinPrice('');
    setMaxPrice('');
    navigate('/books');
  };

  useEffect(() => {
    return () => {
      if (searchDebounce.current) clearTimeout(searchDebounce.current);
    };
  }, []);

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <form onSubmit={handleSearch} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            value={searchTerm}
            onChange={(e) => handleSearchInput(e.target.value)}
            placeholder="Search books..."
            className="flex-1 rounded-2xl border border-slate-700 bg-slate-950 px-4 py-2 text-white outline-none transition focus:border-cyan-400"
          />
          <input
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Min price"
            className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-2 text-white sm:w-28"
          />
          <input
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max price"
            className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-2 text-white sm:w-28"
          />
          <button type="submit" className="rounded-full border border-cyan-500 bg-cyan-500 px-4 py-2 text-slate-950 hover:bg-cyan-400">Search</button>
          <button type="button" onClick={handleApplyFilters} className="rounded-full border border-slate-700 px-4 py-2 hover:bg-slate-800">Apply filters</button>
          <button type="button" onClick={handleClear} className="rounded-full border border-slate-700 px-4 py-2 hover:bg-slate-800">Clear</button>
        </form>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h1 className="text-3xl font-bold text-white">
            {searchQuery ? `Search results for “${searchQuery}”` : category ? `${category.charAt(0).toUpperCase() + category.slice(1)} Books` : 'All Books'}
          </h1>
          <p className="text-sm text-slate-400">
            {searchQuery ? `${filtered.length} matching books` : category ? `Browse books in the ${category} category` : 'Browse all available titles'}
          </p>
        </div>

        {loading ? (
          <p className="mt-6 text-slate-400">Loading books...</p>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {(filtered || []).map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default BooksPage;
