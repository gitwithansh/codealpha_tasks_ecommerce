import React, { useState } from 'react';
import { login } from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login({ setUser }) {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const nav = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await login({ email, password });
    if (res.token) {
      localStorage.setItem('token', res.token);
      setUser(res.user);
      nav('/');
    } else {
      setErr(res.message || 'Login failed');
    }
  }

  return (
    <div className="container mx-auto p-4 max-w-md">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <form onSubmit={handleSubmit} className="space-y-3 bg-white p-4 rounded shadow">
        <input value={email} onChange={e=> setEmail(e.target.value)} className="w-full border p-2 rounded" placeholder="Email" />
        <input value={password} onChange={e=> setPassword(e.target.value)} type="password" className="w-full border p-2 rounded" placeholder="Password" />
        <button className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
        {err && <div className="text-red-500">{err}</div>}
      </form>
    </div>
  );
}
