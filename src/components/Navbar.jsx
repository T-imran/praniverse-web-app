import { AppBar, Toolbar, Typography, Button, TextField, Box, InputAdornment, useTheme } from "@mui/material";
import { Link } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import "./NavbarCss.css"
import logoImg from '../assets/LOGO.png';

const Navbar = () => {
  const theme = useTheme();
  return (
    <AppBar position="static" sx={{ backgroundColor: theme.palette.primary.main }}>
      <Toolbar>
        {/* Logo / Title */}
        <Box
          component={Link}
          to="/"
          sx={{ display: 'flex', alignItems: 'center', flexGrow: 1, textDecoration: 'none', color: 'inherit' }}
        >
          <Box component="img" src={logoImg} alt="logo" sx={{ height: 40, mr: 1 }} />
          <Typography variant="h6" sx={{ color: '#fff' }}>PRANI VERSE</Typography>
        </Box>

        {/* Search Box */}
        <Box sx={{ flexGrow: 2, display: "flex", justifyContent: "center" }}>
          <TextField
            variant="outlined"
            size="small"
            placeholder="Search..."
            sx={{ width: "100%", maxWidth: 400, bgcolor: theme.palette.background.paper, borderRadius: 1 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Navigation Buttons */}
        <Box className="nav-btn">
          <Button sx={{ color: '#fff' }} component={Link} to="/">Home</Button>
          <Button sx={{ color: '#fff' }} component={Link} to="/products">Products</Button>
          <Button sx={{ color: '#fff' }} component={Link} to="/cart">Cart</Button>
          <Button sx={{ color: '#fff' }} component={Link} to="/login">Login</Button>
          <Button sx={{ color: '#fff' }} component={Link} to="/register">Register</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
