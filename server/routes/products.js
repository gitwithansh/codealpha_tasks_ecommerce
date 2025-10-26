import express from 'express'
import Products from '../models/Product.js';
const productRoutes=express.Router()

// list products (basic pagination)
productRoutes.get('/', async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = 12;
  try {
    const count = await Products.countDocuments();
    const products = await Products.find()
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();
    res.json({ products, page, pages: Math.ceil(count / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// single product
productRoutes.get('/:id', async (req, res) => {
  try {
    const p = await Products.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Not found' });
    res.json(p);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default productRoutes;
