import api from './api';

export async function register(payload) {
  // payload: { firstName, lastName, email, dateOfBirth, mobileNumber, password }
  const res = await api.post('/api/v1/auth/register', payload);
  return res.data;
}

export async function login(payload) {
  // payload: { email, password }
  const res = await api.post('/api/v1/auth/authenticate', payload);
  return res.data;
}

export function logout() {
  try { localStorage.removeItem('auth_token'); } catch (e) {}
}
