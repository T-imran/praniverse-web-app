import axios from 'axios';

//const API_BASE = 'http://localhost:8090';
const API_BASE = 'https://praniverse.onrender.com/';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach token from localStorage as Bearer
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: if a response contains a token payload, store it
api.interceptors.response.use(
  (response) => {
    // If the API responds with { token, ... } at top level, store token
    if (response && response.data && response.data.token) {
      try {
        localStorage.setItem('auth_token', response.data.token);
      } catch (e) {
        // ignore storage errors
      }
    }
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
