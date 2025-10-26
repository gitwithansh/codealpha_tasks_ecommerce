import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { createOrder } from '../api';

export default function Cart({ user }) {
  const { cart, updateQty, removeFromCart, clearCart } = useCart();
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState('');

  const itemsPrice = cart.reduce((s,i)=> s + i.price * i.qty, 0);
  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const totalPrice = itemsPrice + shippingPrice;

  async function handlePlaceOrder() {
    if (!user) {
      setMessage('You must be logged in to place an order');
      return;
    }
    setProcessing(true);
    const token = localStorage.getItem('token');
    const orderData = {
      items: cart,
      shippingAddress: { address: 'N/A', city: 'N/A', postalCode: 'N/A', country: 'N/A' },
      paymentMethod: 'COD'
    };
    const res = await createOrder(token, orderData);
    setProcessing(false);
    if (res._id) {
      setMessage('Order placed! ID: ' + res._id);
      clearCart();
    } else {
      setMessage(res.message || 'Failed to place order');
    }
  }

  if (cart.length === 0) return <div className="container mx-auto p-4">Cart is empty</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          {cart.map(item => (
            <div key={item.product} className="bg-white rounded p-3 flex items-center justify-between mb-3">
              <div className="flex items-center">
                <img src={item.image || 'https://via.placeholder.com/80'} alt={item.name} className="h-16 w-16 object-cover rounded mr-3" />
                <div>
                  <div className="font-semibold">{item.name}</div>
                  <div>Rs{item.price.toFixed(2)}</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <input type="number" min="1" value={item.qty} onChange={e => updateQty(item.product, Number(e.target.value))} className="w-20 border rounded px-2 py-1" />
                <button onClick={() => removeFromCart(item.product)} className="text-red-500">Remove</button>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold">Order Summary</h2>
          <div className="mt-2">Items: Rs{itemsPrice.toFixed(2)}</div>
          <div>Shipping: Rs{shippingPrice.toFixed(2)}</div>
          <div className="font-bold mt-2">Total: Rs{totalPrice.toFixed(2)}</div>
          <button onClick={handlePlaceOrder} className="mt-4 w-full px-4 py-2 bg-green-600 text-white rounded" disabled={processing}>
            {processing ? 'Processing...' : 'Place Order'}
          </button>
          {message && <div className="mt-2 text-sm">{message}</div>}
        </div>
      </div>
    </div>
  );
}
