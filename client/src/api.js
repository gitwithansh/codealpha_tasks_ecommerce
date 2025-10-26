const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export async function fetchProducts(page=1) {
  const res = await fetch(`${BASE}/products?page=${page}`);
  return res.json();
}

export async function fetchProduct(id) {
  const res = await fetch(`${BASE}/products/${id}`);
  return res.json();
}

export async function register(data) {
  const res = await fetch(`${BASE}/auth/register`, {
    method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data)
  });
  return res.json();
}

export async function login(data) {
  const res = await fetch(`${BASE}/auth/login`, {
    method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data)
  });
  return res.json();
}

export async function createOrder(token, orderData) {
  const res = await fetch(`${BASE}/orders`, {
    method: 'POST',
    headers: { 'Content-Type':'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(orderData)
  });
  return res.json();
}
