import Product from '../models/Product.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getProducts = asyncHandler(async (req, res) => {
  const filters = {};
  const { category, search } = req.query;

  if (category) {
    filters.category = category;
  }

  if (search) {
    filters.name = { $regex: search, $options: 'i' };
  }

  const products = await Product.find(filters).sort({ createdAt: -1 });
  res.json(products);
});

export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.json(product);
});

