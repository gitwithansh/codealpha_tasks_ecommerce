import 'dotenv/config'
import mongoose from 'mongoose';
import Products from './models/Product.js';

const products = [
  { name: 'Leather Sneakers', description: 'Comfortable sneakers', price: 59.99, image: '/images/sneakers.jpg', countInStock: 50 },
  { name: 'Classic Watch', description: 'Analog watch with leather strap', price: 120.00, image: '/images/watch.jpg', countInStock: 20 },
  { name: 'Wireless Headphones', description: 'Noise cancelling', price: 89.99, image: '/images/wireless.jpg', countInStock: 35 },
  { name: 'Denim Jacket', description: 'Stylish denim', price: 75.00, image: '/images/denim.jpg', countInStock: 15 }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Products.deleteMany({});
  await Products.insertMany(products);
  console.log('Seeded products');
  process.exit();
}

seed().catch(e => { console.error(e); process.exit(1); });
