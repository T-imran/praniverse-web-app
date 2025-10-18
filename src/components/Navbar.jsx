import { AppBar, Toolbar, Typography, Button, TextField, Box, InputAdornment } from "@mui/material";
import { Link } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import "./NavbarCss.css"

const Navbar = () => {
  return (
    <AppBar position="static" sx={{backgroundColor:"#D4AF37"}}>
      <Toolbar>
        {/* Logo / Title */}
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          My Pet Shop
        </Typography>

        {/* Search Box */}
        <Box sx={{ flexGrow: 2, display: "flex", justifyContent: "center" }}>
          <TextField
            variant="outlined"
            size="small"
            placeholder="Search..."
            sx={{ width: "100%", maxWidth: 400, bgcolor: "white", borderRadius: 1 }}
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
        <Button color="inherit" component={Link} to="/" >
          Home
        </Button>
        <Button color="inherit" component={Link} to="/products">
          Products
        </Button>
        <Button color="inherit" component={Link} to="/cart">
          Cart
        </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
