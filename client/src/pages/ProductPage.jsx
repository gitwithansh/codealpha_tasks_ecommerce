import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProduct } from '../api.js';
import { useCart } from '../contexts/CartContext.jsx';

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const navigate = useNavigate();

  useEffect(()=> {
    fetchProduct(id).then(setProduct);
  }, [id]);

  if (!product) return <div className="p-4">Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="grid md:grid-cols-2 gap-6">
        <img src={product.image || 'https://via.placeholder.com/600'} alt={product.name} className="w-full h-96 object-cover rounded"/>
        <div>
          <h2 className="text-2xl font-bold">{product.name}</h2>
          <p className="mt-2 text-gray-700">{product.description}</p>
          <p className="mt-4 text-xl font-semibold">Rs{product.price.toFixed(2)}</p>
          <div className="mt-4 flex items-center space-x-2">
            <label>Qty:</label>
            <input type="number" min="1" value={qty} onChange={e=> setQty(Number(e.target.value))} className="w-20 border rounded px-2 py-1" />
          </div>
          <div className="mt-4 space-x-2">
            <button onClick={() => { addToCart(product, qty); navigate('/cart'); }} className="px-4 py-2 bg-blue-600 text-white rounded">Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
