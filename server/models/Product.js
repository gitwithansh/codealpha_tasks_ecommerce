import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  image: String,
  countInStock: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

const Products = mongoose.model('Product', productSchema);
export default Products
