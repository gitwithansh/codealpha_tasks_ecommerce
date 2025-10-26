import express from 'express'
import { auths } from '../middleware/auth.js';
import Orders from '../models/Order.js';
import Products from '../models/Product.js';
const orderRoutes = express.Router()

// create order (authenticated)
orderRoutes.post('/', auths, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;
    if (!items || items.length === 0) return res.status(400).json({ message: 'Cart empty' });

    // compute totals
    let itemsPrice = 0;
    const orderItems = [];
    for (const it of items) {
      const prod = await Products.findById(it.product);
      if (!prod) return res.status(400).json({ message: 'Invalid product in cart' });
      orderItems.push({
        product: prod._id,
        name: prod.name,
        price: prod.price,
        qty: it.qty,
        image: prod.image
      });
      itemsPrice += prod.price * it.qty;
    }
    const shippingPrice = itemsPrice > 100 ? 0 : 10;
    const totalPrice = itemsPrice + shippingPrice;
    const order = new Orders({
      user: req.user._id,
      items: orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      shippingPrice,
      totalPrice
    });
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// get user's orders
orderRoutes.get('/', auths, async (req, res) => {
  try {
    const orders = await Orders.find({ user: req.user._id }).populate('items.product').sort('-createdAt');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default orderRoutes;
