import React from 'react';
import { Box, Grid, Typography, TextField, Button, IconButton } from '@mui/material';
import { Facebook, Twitter, Instagram, LinkedIn } from '@mui/icons-material';

const Footer = () => {
  return (
    <Box sx={{ bgcolor: '#f8f9fa', p: 6 }}>
      <Grid container spacing={4} justifyContent="space-between">
        {/* Newsletter Subscription */}
        <Grid item xs={12} md={4}>
          <Typography variant="h6" gutterBottom>
            Subscribe to our Newsletter
          </Typography>
          <Typography variant="body2" color="textSecondary" gutterBottom>
            Get the latest updates and offers.
          </Typography>
          <Box component="form" sx={{ display: 'flex', mt: 2 }}>
            <TextField
              variant="outlined"
              placeholder="Enter your email"
              size="small"
              sx={{ flexGrow: 1, mr: 1 }}
            />
            <Button variant="contained" color="primary">
              Subscribe
            </Button>
          </Box>
        </Grid>

        {/* Navigation Links */}
        <Grid item xs={12} md={4}>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography variant="h6" gutterBottom>
                Company
              </Typography>
              <Typography variant="body2" color="textSecondary">About Us</Typography>
              <Typography variant="body2" color="textSecondary">Careers</Typography>
              <Typography variant="body2" color="textSecondary">Press</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="h6" gutterBottom>
                Support
              </Typography>
              <Typography variant="body2" color="textSecondary">Help Center</Typography>
              <Typography variant="body2" color="textSecondary">Contact Us</Typography>
              <Typography variant="body2" color="textSecondary">Privacy Policy</Typography>
            </Grid>
          </Grid>
        </Grid>

        {/* Social Media Icons */}
        <Grid item xs={12} md={4}>
          <Typography variant="h6" gutterBottom>
            Follow Us
          </Typography>
          <Box sx={{ display: 'flex', mt: 1 }}>
            <IconButton color="inherit" href="https://facebook.com">
              <Facebook />
            </IconButton>
            <IconButton color="inherit" href="https://twitter.com">
              <Twitter />
            </IconButton>
            <IconButton color="inherit" href="https://instagram.com">
              <Instagram />
            </IconButton>
            <IconButton color="inherit" href="https://linkedin.com">
              <LinkedIn />
            </IconButton>
          </Box>
        </Grid>
      </Grid>

      {/* Contact Information */}
      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Typography variant="body2" color="textSecondary">
          Contact us: +1 234 567 890 | email@example.com
        </Typography>
      </Box>

      {/* Copyright Notice */}
      <Box sx={{ mt: 2, textAlign: 'center' }}>
        <Typography variant="body2" color="textSecondary">
          © {new Date().getFullYear()} Your Company Name. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
