export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333';

export const imgUrl = (path = '') => (path.startsWith('http') ? path : `${API_URL}${path}`);

const request = async (url, options) => {
  const res = await fetch(`${API_URL}${url}`, options);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
};

const post = (url, body) =>
  request(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

export const getCategories = () => request('/categories/all');
export const getProducts = () => request('/products/all');
export const getCategory = (id) => request(`/categories/${id}`);
export const sendSale = (body) => post('/sale/send', body);
export const sendOrder = (body) => post('/order/send', body);
