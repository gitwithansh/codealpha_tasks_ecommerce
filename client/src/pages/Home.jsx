import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../api';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(()=> {
    fetchProducts(page).then(data => setProducts(data.products || []));
  }, [page]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map(p => <ProductCard key={p._id} p={p} />)}
      </div>
      {/* simple pagination control */}
      <div className="mt-6 flex justify-center space-x-2">
        <button onClick={()=> setPage(p => Math.max(1, p-1))} className="px-3 py-1 bg-gray-200 rounded">Prev</button>
        <span className="px-3 py-1 bg-white border rounded">Page {page}</span>
        <button onClick={()=> setPage(p => p+1)} className="px-3 py-1 bg-gray-200 rounded">Next</button>
      </div>
    </div>
  );
}
