import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ p }) {
  return (
    <div className="bg-white rounded shadow p-4">
      <Link to={`/product/${p._id}`}>
        <img src={p.image || 'https://via.placeholder.com/300'} alt={p.name} className="h-40 w-full object-cover mb-3 rounded" />
        <h3 className="font-semibold">{p.name}</h3>
        <p className="text-sm text-gray-600">Rs{p.price.toFixed(2)}</p>
      </Link>
    </div>
  );
}
