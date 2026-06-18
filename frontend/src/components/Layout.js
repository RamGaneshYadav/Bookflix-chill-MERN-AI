import { Link } from 'react-router-dom';
import { FaMoon, FaSun, FaBars, FaUserCircle, FaShoppingCart, FaBell, FaShieldAlt } from 'react-icons/fa';
import { useEffect, useState } from 'react';
import Footer from './Footer';
import { useDispatch, useSelector } from 'react-redux';
import { clearUser, setTheme } from '../store/store';
import { logout } from '../services/auth.service';

const Layout = ({ children }) => {
  const dispatch = useDispatch();
  const auth = useSelector((s) => s.auth);
  const themeMode = useSelector((s) => s.theme.mode);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [open, setOpen] = useState(false);

  const bookTypes = ['technical', 'magical', 'research', 'magazine', 'nobel', 'story'];

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    const preferred = storedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    dispatch(setTheme(preferred));
  }, [dispatch]);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('dark', themeMode === 'dark');
    html.classList.toggle('light', themeMode === 'light');
    html.style.colorScheme = themeMode;
    localStorage.setItem('theme', themeMode);
  }, [themeMode]);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed', error);
    }
    dispatch(clearUser());
    window.location.href = '/';
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${themeMode === 'dark' ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'}`}>
      <header className={`sticky top-0 z-30 border-b backdrop-blur-lg transition-colors duration-300 ${themeMode === 'dark' ? 'bg-slate-950/90 border-slate-800' : 'bg-white/90 border-slate-200'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4 relative">
            <button onClick={() => setOpen((o) => !o)} className="p-2 text-slate-400 hover:text-white"> <FaBars /> </button>
            <Link to="/" className="text-2xl font-semibold tracking-tight text-cyan-500">Bookflix & Chill</Link>
            <div className="relative">
              <Link to="/books" className="text-sm text-slate-500 hover:text-slate-900">All Books</Link>
              <button
                type="button"
                onClick={() => setCategoriesOpen((prev) => !prev)}
                className="ml-2 text-sm text-slate-400 hover:text-slate-700"
                aria-label="Toggle book categories"
              >
                ▾
              </button>
              {categoriesOpen && (
                <div className={`absolute left-0 z-20 mt-2 w-44 rounded-3xl border ${themeMode === 'dark' ? 'border-slate-800 bg-slate-950/95' : 'border-slate-200 bg-white/95'} p-3 shadow-xl`}>
                  {bookTypes.map((type) => (
                    <Link
                      key={type}
                      to={`/books?category=${encodeURIComponent(type)}`}
                      onClick={() => setCategoriesOpen(false)}
                      className={`block rounded-2xl px-3 py-2 text-sm transition ${themeMode === 'dark' ? 'text-slate-200 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100'}`}
                    >
                      {type.charAt(0).toUpperCase() + type.slice(1)} Books
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="relative flex items-center gap-4">
            {auth.user?.role === 'admin' && (
              <Link to="/admin" className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition ${themeMode === 'dark' ? 'bg-cyan-600 text-white hover:bg-cyan-700' : 'bg-cyan-500 text-white hover:bg-cyan-600'}`}>
                <FaShieldAlt className="text-lg" />
                Admin
              </Link>
            )}
            <Link to="/cart" className="relative inline-flex items-center justify-center rounded-full border p-2 text-slate-400 transition hover:bg-slate-200/50">
              <FaShoppingCart />
              {auth.user?.cart?.length > 0 && (
                <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-rose-500 px-1.5 text-[10px] font-semibold text-white">
                  {auth.user.cart.length}
                </span>
              )}
            </Link>
            <Link to="/dashboard" className="relative inline-flex items-center justify-center rounded-full border p-2 text-slate-400 transition hover:bg-slate-200/50">
              <FaBell />
              {auth.user?.notifications && auth.user.notifications.filter((n) => !n.read).length > 0 && (
                <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-cyan-500 px-1.5 text-[10px] font-semibold text-white">
                  {auth.user.notifications.filter((n) => !n.read).length}
                </span>
              )}
            </Link>
            <button
              onClick={() => dispatch(setTheme(themeMode === 'dark' ? 'light' : 'dark'))}
              className="rounded-full border p-2 transition hover:bg-slate-200/50"
              aria-label="Toggle theme"
            >
              {themeMode === 'dark' ? <FaSun className="text-cyan-400" /> : <FaMoon className="text-slate-600" />}
            </button>
            <button
              type="button"
              onClick={() => setAccountOpen((o) => !o)}
              className="rounded-full border p-2 text-slate-500 transition hover:bg-slate-200/50"
              aria-label="Open account menu"
            >
              <FaUserCircle />
            </button>
            {accountOpen && (
              <div className={`absolute right-0 top-full z-20 mt-2 w-52 rounded-3xl border p-3 shadow-xl ${themeMode === 'dark' ? 'border-slate-800 bg-slate-950/95' : 'border-slate-200 bg-white/95'}`}>
                {auth.user ? (
                  <>
                    <Link to="/dashboard" onClick={() => setAccountOpen(false)} className="block rounded-2xl px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100">Dashboard</Link>
                    <Link to="/recommendations" onClick={() => setAccountOpen(false)} className="block rounded-2xl px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100">Recommendations</Link>
                    <Link to="/subscription" onClick={() => setAccountOpen(false)} className="block rounded-2xl px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100">Subscription</Link>
                    {auth.user.role === 'admin' && (
                      <>
                        <Link to="/admin" onClick={() => setAccountOpen(false)} className="block rounded-2xl px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100">Admin Dashboard</Link>
                        <Link to="/admin/books" onClick={() => setAccountOpen(false)} className="block rounded-2xl px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100">Manage Books</Link>
                      </>
                    )}
                    <button
                      onClick={() => {
                        setAccountOpen(false);
                        handleLogout();
                      }}
                      className="mt-2 w-full rounded-2xl bg-rose-500 px-3 py-2 text-left text-sm font-semibold text-white hover:bg-rose-400"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setAccountOpen(false)} className="block rounded-2xl px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100">Login</Link>
                    <Link to="/register" onClick={() => setAccountOpen(false)} className="block rounded-2xl px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100">Sign Up</Link>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
        {open && (
          <nav className={`border-t ${themeMode === 'dark' ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-white'}`}>
            <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 flex flex-col gap-2">
              <Link to="/books" onClick={() => setOpen(false)} className="text-slate-500 hover:text-slate-900">All Books</Link>
              <Link to="/recommendations" onClick={() => setOpen(false)} className="text-slate-500 hover:text-slate-900">Recommendations</Link>
              <Link to="/subscription" onClick={() => setOpen(false)} className="text-slate-500 hover:text-slate-900">Subscription</Link>
              <Link to="/" onClick={() => setOpen(false)} className="text-slate-500 hover:text-slate-900">Home</Link>
              <Link to="/forgot-password" onClick={() => setOpen(false)} className="text-slate-500 hover:text-slate-900">Forgot password</Link>
            </div>
          </nav>
        )}
      </header>
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
