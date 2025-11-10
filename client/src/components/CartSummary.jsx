const CartSummary = ({ totalItems = 0, totalPrice = 0 }) => {
  const formattedTotal = Number(totalPrice || 0).toFixed(2);

  return (
    <aside className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-100">
      <h2 className="text-lg font-semibold text-slate-800">Order Summary</h2>
      <dl className="mt-4 space-y-3 text-sm text-slate-600">
        <div className="flex items-center justify-between">
          <dt>Items</dt>
          <dd>{totalItems}</dd>
        </div>
        <div className="flex items-center justify-between text-base font-semibold text-slate-800">
          <dt>Total</dt>
          <dd>${formattedTotal}</dd>
        </div>
      </dl>
      <button
        type="button"
        className="mt-6 w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light"
      >
        Proceed to Checkout
      </button>
      <p className="mt-3 text-xs text-slate-400">
        Checkout flow is coming soon. Review your cart before continuing.
      </p>
    </aside>
  );
};

export default CartSummary;

