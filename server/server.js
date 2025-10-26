import 'dotenv/config';
import express from 'express'
import mongoose from 'mongoose';
import cors from 'cors';

import authRoutes from './routes/auth.js'
import productRoutes from './routes/products.js';
import orderRoutes from './routes/orders.js';

const app = express();
app.use(express.json());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));

// connect db
mongoose.connect(process.env.MONGO_URI).then(()=> console.log('MongoDB connected'))
  .catch(err => { console.error(err); process.exit(1); });

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));
