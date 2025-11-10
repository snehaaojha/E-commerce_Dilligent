import { Link } from 'react-router-dom';
import useCart from '../hooks/useCart.js';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import CartItem from '../components/CartItem.jsx';
import CartSummary from '../components/CartSummary.jsx';

const Cart = () => {
  const {
    items,
    loading,
    updating,
    error,
    totalItems,
    totalPrice,
    removeFromCart,
    refreshCart,
  } = useCart();

  if (loading) {
    return <Loader message="Loading your cart..." />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        action={
          <button
            type="button"
            onClick={refreshCart}
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            Try again
          </button>
        }
      />
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm shadow-slate-100">
        <h2 className="text-2xl font-semibold text-slate-800">Your cart is empty</h2>
        <p className="mt-2 text-sm text-slate-500">
          Browse our catalog to discover your next favorite product.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row">
      <section className="flex-1 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-slate-800">Shopping Cart</h1>
          {updating ? (
            <span className="text-sm text-primary">Updating...</span>
          ) : null}
        </div>
        <div className="space-y-4">
          {items.map((item) => (
            <CartItem key={item.product?._id} item={item} onRemove={removeFromCart} />
          ))}
        </div>
      </section>

      <CartSummary totalItems={totalItems} totalPrice={totalPrice} />
    </div>
  );
};

export default Cart;

