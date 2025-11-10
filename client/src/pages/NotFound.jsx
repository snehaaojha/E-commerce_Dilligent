import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm shadow-slate-100">
    <h1 className="text-3xl font-semibold text-slate-800">Page not found</h1>
    <p className="mt-2 text-sm text-slate-500">
      The page you are looking for might have been removed or is temporarily unavailable.
    </p>
    <Link
      to="/"
      className="mt-6 inline-flex justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
    >
      Back to home
    </Link>
  </div>
);

export default NotFound;

