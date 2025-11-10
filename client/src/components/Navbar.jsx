import { Link, NavLink } from 'react-router-dom';
import useCart from '../hooks/useCart.js';

const Navbar = () => {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-30 bg-white shadow-sm shadow-slate-100">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-xl font-semibold text-primary">
          Dilligent Shop
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `transition-colors hover:text-primary ${
                isActive ? 'text-primary' : ''
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `relative inline-flex items-center gap-2 rounded-full border border-transparent bg-primary px-4 py-2 text-white transition hover:bg-primary-dark ${
                isActive ? 'ring-2 ring-primary-light ring-offset-2' : ''
              }`
            }
          >
            <span>Cart</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-semibold text-primary">
              {totalItems}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

