import { useEffect, useMemo, useState } from 'react';
import api from '../lib/api.js';
import useCart from '../hooks/useCart.js';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import ProductGrid from '../components/ProductGrid.jsx';

const Home = () => {
  const { addToCart, updating } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/products');
        setProducts(data);
        setError(null);
      } catch (fetchError) {
        setError(fetchError.response?.data?.message || 'Unable to load products.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = new Set(products.map((product) => product.category));
    return ['all', ...Array.from(uniqueCategories)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' ||
        product.category?.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [products, searchTerm, selectedCategory]);

  const handleAddToCart = async (productId) => {
    await addToCart(productId, 1);
  };

  if (loading) {
    return <Loader message="Fetching products..." />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        action={
          <button
            type="button"
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark"
            onClick={() => window.location.reload()}
          >
            Refresh
          </button>
        }
      />
    );
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10">
      <section className="rounded-3xl bg-gradient-to-r from-primary to-blue-500 px-6 py-16 text-white shadow-lg sm:px-10 lg:px-16">
        <div className="max-w-2xl space-y-4">
          <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            Discover products curated for modern living.
          </h1>
          <p className="text-lg text-blue-100">
            Shop the latest essentials for your workspace, home, and daily adventures.
          </p>
          <a
            href="#products"
            className="inline-flex items-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-primary shadow-lg shadow-primary/30 transition hover:bg-blue-50"
          >
            Start exploring
          </a>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white px-4 py-6 shadow-sm shadow-slate-100 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex-1">
            <h2 className="text-2xl font-semibold text-slate-800">All Products</h2>
            <p className="mt-1 text-sm text-slate-500">
              Browse our curated catalog and add your favorites to the cart.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="search"
              placeholder="Search products"
              className="w-full rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-light sm:w-64"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="w-full rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-light sm:w-48"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === 'all'
                    ? 'All categories'
                    : category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div id="products" className="mt-8">
          {filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} onAddToCart={handleAddToCart} />
          ) : (
            <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500">
              No products found. Try adjusting your search or filters.
            </p>
          )}
        </div>
        {updating ? (
          <p className="mt-6 text-center text-sm text-primary">
            Updating your cart...
          </p>
        ) : null}
      </section>
    </div>
  );
};

export default Home;

