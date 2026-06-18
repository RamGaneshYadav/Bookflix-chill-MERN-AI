import { useEffect, useState } from 'react';
import { getBooks, createBook, updateBook, deleteBook } from '../services/book.service';
import AdminLayout from '../components/admin/AdminLayout';

const emptyForm = {
  title: '',
  author: '',
  synopsis: '',
  description: '',
  categories: '',
  tags: '',
  coverImage: '',
  pdfUrl: '',
  price: 0,
  priceINR: 0,
  currency: 'INR',
  premium: false,
  featured: false,
};

const AdminBooksPage = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [authorFilter, setAuthorFilter] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const res = await getBooks('limit=200');
      setBooks(res.data.books || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const assemblePayload = () => ({
    title: form.title,
    author: form.author,
    synopsis: form.synopsis,
    description: form.description,
    coverImage: form.coverImage,
    pdfUrl: form.pdfUrl,
    categories: form.categories.split(',').map((item) => item.trim()).filter(Boolean),
    tags: form.tags.split(',').map((item) => item.trim().toLowerCase()).filter(Boolean),
    price: Number(form.price),
    priceINR: Number(form.priceINR),
    currency: form.currency,
    premium: form.premium,
    featured: form.featured,
  });

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this book?')) return;
    try {
      await deleteBook(id);
      setBooks((b) => b.filter((x) => x._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const handleEdit = (book) => {
    setEditing(book);
    setForm({
      title: book.title || '',
      author: book.author || '',
      synopsis: book.synopsis || '',
      description: book.description || '',
      categories: (book.categories || []).join(', '),
      tags: (book.tags || []).join(', '),
      coverImage: book.coverImage || '',
      pdfUrl: book.pdfUrl || '',
      price: book.price || 0,
      priceINR: book.priceINR || 0,
      currency: book.currency || 'INR',
      premium: Boolean(book.premium),
      featured: Boolean(book.featured),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = () => {
    setActiveSearch(searchTerm);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setActiveSearch('');
    setAuthorFilter('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = assemblePayload();
      if (editing) {
        const res = await updateBook(editing._id, payload);
        setBooks((b) => b.map((x) => (x._id === res.data._id ? res.data : x)));
        setEditing(null);
      } else {
        const res = await createBook(payload);
        setBooks((b) => [res.data, ...b]);
      }
      setForm(emptyForm);
    } catch (err) {
      alert(err.response?.data?.message || 'Save failed');
    }
  };

  const filteredBooks = books.filter((b) => {
    const matchesSearch = activeSearch
      ? b.title.toLowerCase().includes(activeSearch.toLowerCase()) || b.author.toLowerCase().includes(activeSearch.toLowerCase())
      : true;
    const matchesAuthor = authorFilter ? b.author.toLowerCase().includes(authorFilter.toLowerCase()) : true;
    return matchesSearch && matchesAuthor;
  });

  return (
    <AdminLayout>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-white">Admin Book Management</h1>
            <p className="mt-2 text-slate-400">Create, edit, and remove books from your catalogue.</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-4">
          <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search title or author" className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-2 text-white" />
          <input value={authorFilter} onChange={(e) => setAuthorFilter(e.target.value)} placeholder="Filter by author" className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-2 text-white" />
          <button type="button" onClick={handleSearch} className="rounded-full bg-cyan-500 px-4 py-2 font-semibold text-slate-950 hover:bg-cyan-400">Search</button>
          <button type="button" onClick={clearFilters} className="rounded-full border border-slate-700 px-4 py-2 hover:bg-slate-800">Clear filters</button>
        </div>

        <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/95 p-6">
          <form onSubmit={handleSubmit} className="grid gap-4 lg:grid-cols-2">
            <input placeholder="Title" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-2 text-white" required />
            <input placeholder="Author" value={form.author} onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))} className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-2 text-white" required />
            <textarea placeholder="Synopsis" value={form.synopsis} onChange={(e) => setForm((f) => ({ ...f, synopsis: e.target.value }))} rows={3} className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white" required />
            <textarea placeholder="Description" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={3} className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white" />
            <input placeholder="Cover image URL" value={form.coverImage} onChange={(e) => setForm((f) => ({ ...f, coverImage: e.target.value }))} className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-2 text-white" />
            <input placeholder="PDF file URL" value={form.pdfUrl} onChange={(e) => setForm((f) => ({ ...f, pdfUrl: e.target.value }))} className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-2 text-white" />
            <input placeholder="Categories (comma separated)" value={form.categories} onChange={(e) => setForm((f) => ({ ...f, categories: e.target.value }))} className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-2 text-white" />
            <input placeholder="Tags (comma separated)" value={form.tags} onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))} className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-2 text-white" />
            <div className="grid gap-4 sm:grid-cols-2">
              <input type="number" placeholder="Price" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))} className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-2 text-white" min={0} />
              <input type="number" placeholder="Price INR" value={form.priceINR} onChange={(e) => setForm((f) => ({ ...f, priceINR: Number(e.target.value) }))} className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-2 text-white" min={0} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input placeholder="Currency" value={form.currency} onChange={(e) => setForm((f) => ({ ...f, currency: e.target.value }))} className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-2 text-white" />
              <div className="flex items-center gap-4">
                <label className="inline-flex items-center gap-2 text-sm text-slate-300">
                  <input type="checkbox" checked={form.premium} onChange={(e) => setForm((f) => ({ ...f, premium: e.target.checked }))} className="h-4 w-4 rounded border-slate-700 bg-slate-950 text-cyan-500" />
                  Premium
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-slate-300">
                  <input type="checkbox" checked={form.featured} onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))} className="h-4 w-4 rounded border-slate-700 bg-slate-950 text-cyan-500" />
                  Featured
                </label>
              </div>
            </div>
            <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
              <button type="submit" className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400">{editing ? 'Update Book' : 'Create Book'}</button>
              {editing && (
                <button type="button" onClick={() => { setEditing(null); setForm(emptyForm); }} className="rounded-full border border-slate-700 px-4 py-3 text-sm text-slate-200 hover:bg-slate-800">Cancel edit</button>
              )}
            </div>
          </form>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {loading ? (
            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6 text-slate-400">Loading books...</div>
          ) : filteredBooks.length === 0 ? (
            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6 text-slate-400">No books found. Add a book to get started.</div>
          ) : (
            filteredBooks.map((b) => (
              <div key={b._id} className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
                <div className="flex items-start gap-4">
                  <div className="h-24 w-20 overflow-hidden rounded-3xl bg-slate-900">
                    <img src={b.coverImage || 'https://via.placeholder.com/160x240'} alt={b.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{b.title}</h3>
                        <p className="text-sm text-slate-400">{b.author}</p>
                      </div>
                      <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">{b.currency || 'INR'} {b.price?.toFixed(0) ?? '0'}</span>
                    </div>
                    <p className="mt-3 text-sm text-slate-400 line-clamp-2">{b.synopsis || b.description || 'No synopsis available.'}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                      <span>{(b.categories || []).join(', ') || 'No categories'}</span>
                      <span>{(b.tags || []).join(', ') || 'No tags'}</span>
                      <span>{b.premium ? 'Premium' : 'Free'}</span>
                      <span>{b.featured ? 'Featured' : 'Standard'}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button onClick={() => handleEdit(b)} className="rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400">Edit</button>
                  <button onClick={() => handleDelete(b._id)} className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-400">Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminBooksPage;
