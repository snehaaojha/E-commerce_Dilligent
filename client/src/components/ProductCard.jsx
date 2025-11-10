import { Link } from 'react-router-dom';

const ProductCard = ({ product, onAddToCart }) => (
  <article className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-100 transition hover:-translate-y-1 hover:shadow-md">
    <figure className="relative aspect-square overflow-hidden rounded-t-2xl bg-slate-100">
      <img
        src={product.image}
        alt={product.name}
        className="h-full w-full object-cover transition duration-700 hover:scale-105"
        loading="lazy"
      />
    </figure>
    <div className="flex flex-1 flex-col gap-3 p-5">
      <header className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">{product.name}</h3>
          <p className="text-sm text-slate-500">{product.category}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
          ${product.price.toFixed(2)}
        </span>
      </header>
      <p className="line-clamp-3 text-sm text-slate-600">{product.description}</p>
      <div className="mt-auto flex items-center gap-3">
        <Link
          to={`/products/${product._id}`}
          className="text-sm font-medium text-primary underline-offset-4 transition hover:underline"
        >
          View details
        </Link>
        <button
          type="button"
          onClick={() => onAddToCart(product._id)}
          className="ml-auto inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light"
        >
          Add to cart
        </button>
      </div>
    </div>
  </article>
);

export default ProductCard;

