const CartItem = ({ item, onRemove }) => (
  <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-100 sm:flex-row sm:items-center sm:gap-6">
    <img
      src={item.product?.image}
      alt={item.product?.name}
      className="h-24 w-24 rounded-lg object-cover"
      loading="lazy"
    />
    <div className="flex flex-1 flex-col gap-1">
      <h3 className="text-base font-semibold text-slate-800">
        {item.product?.name}
      </h3>
      <p className="text-sm text-slate-500">{item.product?.category}</p>
      <p className="text-sm text-slate-600">{item.product?.description}</p>
      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm font-medium text-slate-700">
        <span>Qty: {item.quantity}</span>
        <span>
          Price: ${item.product?.price?.toFixed(2) ?? '0.00'}{' '}
          <span className="text-xs text-slate-400">
            (${(item.product?.price * item.quantity || 0).toFixed(2)} total)
          </span>
        </span>
      </div>
    </div>
    <button
      type="button"
      onClick={() => onRemove(item.product?._id)}
      className="inline-flex items-center justify-center rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-200"
    >
      Remove
    </button>
  </div>
);

export default CartItem;

