import Product from '../models/Product.js';
import products from '../data/products.js';

const seedProducts = async () => {
  const count = await Product.countDocuments();

  if (count === 0) {
    await Product.insertMany(products);
    console.log('Sample products seeded');
  }
};

export default seedProducts;

