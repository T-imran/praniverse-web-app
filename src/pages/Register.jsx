import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Paper, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { register } from '../services/auth';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    dateOfBirth: '',
    mobileNumber: '',
    password: '',
  });
  const [error, setError] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const resp = await register(form);
      // API returns { user, token, present }
      if (resp?.present) {
        setError('Email is already registered');
        return;
      }
      // success: token will be stored by interceptor; redirect to home
      navigate('/');
    } catch (err) {
      setError(err?.response?.data || err.message || 'Registration failed');
    }
  };

  const theme = useTheme();

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', padding: 4, background: theme.palette.background.default, minHeight: '70vh' }}>
      <Paper sx={{ width: 480, padding: 0, overflow: 'hidden' }} elevation={3}>
        <Box sx={{ bgcolor: theme.palette.primary.main, color: '#fff', p: 3 }}>
          <Typography variant="h5">Create an account</Typography>
          <Typography variant="body2" sx={{ mt: 1, color: theme.palette.secondary.main }}>Join our pet community</Typography>
        </Box>
        <Box sx={{ p: 3 }}>
          <form onSubmit={handleSubmit}>
            <TextField fullWidth name="firstName" label="First name" value={form.firstName} onChange={handleChange} sx={{ mb: 1 }} />
            <TextField fullWidth name="lastName" label="Last name" value={form.lastName} onChange={handleChange} sx={{ mb: 1 }} />
            <TextField fullWidth name="email" label="Email" type="email" value={form.email} onChange={handleChange} sx={{ mb: 1 }} />
            <TextField fullWidth name="dateOfBirth" label="Date of birth" type="date" InputLabelProps={{ shrink: true }} value={form.dateOfBirth} onChange={handleChange} sx={{ mb: 1 }} />
            <TextField fullWidth name="mobileNumber" label="Mobile number" value={form.mobileNumber} onChange={handleChange} sx={{ mb: 1 }} />
            <TextField fullWidth name="password" label="Password" type="password" value={form.password} onChange={handleChange} sx={{ mb: 2 }} />

            {error && <Typography color="error" sx={{ mb: 1 }}>{error}</Typography>}

            <Button type="submit" variant="contained" fullWidth sx={{ bgcolor: theme.palette.primary.main, '&:hover': { bgcolor: theme.palette.primary.dark } }}>Register</Button>
          </form>
        </Box>
      </Paper>
    </Box>
  );
};

export default Register;
