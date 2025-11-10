const ErrorMessage = ({ title = 'Something went wrong', message, action }) => (
  <div className="rounded-lg border border-red-100 bg-red-50 px-4 py-4 text-red-700">
    <h3 className="text-sm font-semibold">{title}</h3>
    {message ? <p className="mt-1 text-sm">{message}</p> : null}
    {action ? <div className="mt-4">{action}</div> : null}
  </div>
);

export default ErrorMessage;

