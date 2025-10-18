import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Paper, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/auth';

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await login(form);
      // token stored by interceptor; redirect to home
      navigate('/');
    } catch (err) {
      setError(err?.response?.data || err.message || 'Login failed');
    }
  };

  const theme = useTheme();

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', padding: 4, background: theme.palette.background.default, minHeight: '60vh' }}>
      <Paper sx={{ width: 420, padding: 0 }} elevation={3}>
        <Box sx={{ bgcolor: theme.palette.primary.main, color: '#fff', p: 3 }}>
          <Typography variant="h5">Welcome back</Typography>
          <Typography variant="body2" sx={{ mt: 1, color: theme.palette.secondary.main }}>Sign in to continue</Typography>
        </Box>
        <Box sx={{ p: 3 }}>
          <form onSubmit={handleSubmit}>
            <TextField fullWidth name="email" label="Email" type="email" value={form.email} onChange={handleChange} sx={{ mb: 1 }} />
            <TextField fullWidth name="password" label="Password" type="password" value={form.password} onChange={handleChange} sx={{ mb: 2 }} />

            {error && <Typography color="error" sx={{ mb: 1 }}>{error}</Typography>}

            <Button type="submit" variant="contained" fullWidth sx={{ bgcolor: theme.palette.primary.main, '&:hover': { bgcolor: theme.palette.primary.dark } }}>Login</Button>
          </form>
        </Box>
      </Paper>
    </Box>
  );
};

export default Login;
