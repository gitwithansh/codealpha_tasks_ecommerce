import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

export default function Header({ user, setUser }) {
  const { cart } = useCart();
  const totalItems = cart.reduce((s,i)=> s + i.qty, 0);

  function logout() {
    localStorage.removeItem('token');
    setUser(null);
  }

  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">MyShop</Link>
        <nav className="flex items-center space-x-4">
          <Link to="/cart" className="relative">
            Cart
            {totalItems > 0 && <span className="ml-2 inline-block bg-blue-500 text-white rounded-full px-2 text-xs">{totalItems}</span>}
          </Link>
          {user ? (
            <>
              <span>{user.name}</span>
              <button onClick={logout} className="text-sm text-red-500">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
