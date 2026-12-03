import axios from 'axios';

// Vite replaces VITE_API_URL at build time. Keep local development convenient,
// but never let a production build silently call localhost.
const configuredUrl = import.meta.env.VITE_API_URL?.trim();
const defaultUrl = import.meta.env.PROD
  ? 'https://smartshop-s51z.onrender.com/api'
  : 'http://localhost:5000/api';
let baseURL = (configuredUrl || defaultUrl).replace(/\/+$/, '');
if (!baseURL.endsWith('/api')) baseURL += '/api';

const api = axios.create({ baseURL, timeout: 20000 });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ss_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
