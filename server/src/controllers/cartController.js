import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import asyncHandler from '../utils/asyncHandler.js';

const getSessionId = (req) => {
  return (
    req.body.sessionId ||
    req.query.sessionId ||
    req.headers['x-session-id'] ||
    null
  );
};

const populateCart = async (cart) => {
  if (!cart) {
    return null;
  }

  await cart.populate({
    path: 'items.product',
    select: 'name price image description category',
  });

  return cart;
};

export const getCart = asyncHandler(async (req, res) => {
  const sessionId = req.params.sessionId || getSessionId(req);

  if (!sessionId) {
    res.status(400);
    throw new Error('sessionId is required');
  }

  const cart = await Cart.findOne({ sessionId });
  const populatedCart = await populateCart(cart);

  res.json(
    populatedCart || {
      sessionId,
      items: [],
    },
  );
});

export const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const sessionId = getSessionId(req);

  if (!sessionId) {
    res.status(400);
    throw new Error('sessionId is required');
  }

  if (!productId) {
    res.status(400);
    throw new Error('productId is required');
  }

  const parsedQuantity = Number(quantity);

  if (Number.isNaN(parsedQuantity) || parsedQuantity <= 0) {
    res.status(400);
    throw new Error('Quantity must be a positive number');
  }

  const product = await Product.findById(productId);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  let cart = await Cart.findOne({ sessionId });

  if (!cart) {
    cart = await Cart.create({
      sessionId,
      items: [{ product: productId, quantity: parsedQuantity }],
    });
  } else {
    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId,
    );

    if (existingItem) {
      existingItem.quantity += parsedQuantity;
    } else {
      cart.items.push({ product: productId, quantity: parsedQuantity });
    }

    await cart.save();
  }

  const populatedCart = await populateCart(cart);

  res.status(201).json(populatedCart);
});

export const removeFromCart = asyncHandler(async (req, res) => {
  const sessionId = getSessionId(req);
  const productId = req.params.id;

  if (!sessionId) {
    res.status(400);
    throw new Error('sessionId is required');
  }

  if (!productId) {
    res.status(400);
    throw new Error('Product ID is required');
  }

  const cart = await Cart.findOne({ sessionId });

  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  const existingLength = cart.items.length;
  const updatedItems = cart.items.filter(
    (item) => item.product.toString() !== productId,
  );

  if (existingLength === updatedItems.length) {
    res.status(404);
    throw new Error('Product not found in cart');
  }

  cart.items = updatedItems;
  await cart.save();

  const populatedCart = await populateCart(cart);

  res.json(populatedCart);
});

