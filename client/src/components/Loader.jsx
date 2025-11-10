const Loader = ({ message = 'Loading...' }) => (
  <div className="flex w-full flex-col items-center justify-center gap-3 py-12 text-slate-500">
    <span className="inline-block h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent"></span>
    <p className="text-sm font-medium">{message}</p>
  </div>
);

export default Loader;

