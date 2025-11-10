import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import api from '../lib/api.js';

const SESSION_KEY = 'dilligent-shop-session';

const CartContext = createContext();

const createSessionId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `session_${Math.random().toString(36).slice(2)}_${Date.now()}`;
};

const normalizeItems = (items = []) =>
  items.map((item) => ({
    product: item.product,
    quantity: item.quantity,
  }));

export const CartProvider = ({ children }) => {
  const [sessionId, setSessionId] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const storedSessionId =
      typeof window !== 'undefined' && localStorage.getItem(SESSION_KEY);

    const activeSessionId = storedSessionId || createSessionId();

    if (!storedSessionId && typeof window !== 'undefined') {
      localStorage.setItem(SESSION_KEY, activeSessionId);
    }

    setSessionId(activeSessionId);

    const fetchCart = async () => {
      if (!activeSessionId) return;

      setLoading(true);

      try {
        const { data } = await api.get(`/cart/${activeSessionId}`);
        setItems(normalizeItems(data.items));
        setError(null);
      } catch (fetchError) {
        setError(
          fetchError.response?.data?.message || 'Unable to load your cart.',
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  const refreshCart = useCallback(async () => {
    if (!sessionId) return;

    try {
      const { data } = await api.get(`/cart/${sessionId}`);
      setItems(normalizeItems(data.items));
      setError(null);
    } catch (refreshError) {
      setError(
        refreshError.response?.data?.message || 'Unable to refresh cart data.',
      );
    }
  }, [sessionId]);

  const addToCart = useCallback(
    async (productId, quantity = 1) => {
      if (!sessionId) return;

      setUpdating(true);

      try {
        const { data } = await api.post('/cart', {
          sessionId,
          productId,
          quantity,
        });

        setItems(normalizeItems(data.items));
        setError(null);
      } catch (addError) {
        setError(addError.response?.data?.message || 'Unable to add to cart.');
      } finally {
        setUpdating(false);
      }
    },
    [sessionId],
  );

  const removeFromCart = useCallback(
    async (productId) => {
      if (!sessionId) return;

      setUpdating(true);

      try {
        const { data } = await api.delete(`/cart/${productId}`, {
          params: { sessionId },
        });

        setItems(normalizeItems(data.items));
        setError(null);
      } catch (removeError) {
        setError(
          removeError.response?.data?.message || 'Unable to remove from cart.',
        );
      } finally {
        setUpdating(false);
      }
    },
    [sessionId],
  );

  const totals = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce((sum, item) => {
      const price = item.product?.price || 0;
      return sum + price * item.quantity;
    }, 0);

    return { totalItems, totalPrice };
  }, [items]);

  const value = useMemo(
    () => ({
      sessionId,
      items,
      loading,
      updating,
      error,
      addToCart,
      removeFromCart,
      refreshCart,
      ...totals,
    }),
    [sessionId, items, loading, updating, error, totals, addToCart, removeFromCart, refreshCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCartContext = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCartContext must be used within a CartProvider');
  }

  return context;
};

