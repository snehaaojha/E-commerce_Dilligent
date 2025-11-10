import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../lib/api.js';
import useCart from '../hooks/useCart.js';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, updating } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
        setError(null);
      } catch (fetchError) {
        setError(fetchError.response?.data?.message || 'Unable to load product.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    await addToCart(product._id, 1);
    navigate('/cart');
  };

  if (loading) {
    return <Loader message="Loading product..." />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        action={
          <button
            type="button"
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark"
            onClick={() => navigate(-1)}
          >
            Go back
          </button>
        }
      />
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-200">
      <div className="grid gap-10 p-6 sm:grid-cols-2 sm:p-10">
        <figure className="overflow-hidden rounded-3xl bg-slate-100">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </figure>
        <div className="flex flex-col gap-6">
          <div>
            <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
              {product.category}
            </span>
            <h1 className="mt-3 text-3xl font-semibold text-slate-800">
              {product.name}
            </h1>
            <p className="mt-4 text-base text-slate-600">{product.description}</p>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-2xl font-bold text-primary">
              ${product.price.toFixed(2)}
            </p>
            <p className="text-sm text-slate-500">
              Ships within 2-3 business days.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={updating}
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light disabled:cursor-not-allowed disabled:opacity-70"
            >
              {updating ? 'Adding...' : 'Add to cart'}
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center justify-center rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Continue shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

