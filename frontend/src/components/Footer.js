import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="mt-12 border-t border-slate-800 bg-slate-950/80">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row">
          <div>
            <h3 className="text-lg font-semibold text-white">Bookflix & Chill</h3>
            <p className="mt-2 text-sm text-slate-400">Modern reading, priced in INR.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/books" className="text-sm text-slate-300 hover:text-white">All Books</Link>
            <Link to="/dashboard" className="text-sm text-slate-300 hover:text-white">Your Dashboard</Link>
            <a href="#" className="text-sm text-slate-300 hover:text-white">Help</a>
            <a href="#" className="text-sm text-slate-300 hover:text-white">Terms</a>
          </div>
        </div>
        <div className="mt-6 text-sm text-slate-500">© {new Date().getFullYear()} Bookflix & Chill</div>
      </div>
    </footer>
  );
};

export default Footer;
