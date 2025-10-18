import { Box, Button, Typography, Stack } from "@mui/material";
import Products from "./Products";

const Home = () => {
  return (
    <>
    <Box
      sx={{
        width: "100%",
        height: "400px", // Adjust height as needed
        backgroundImage: "url('https://cdn.pixabay.com/photo/2016/07/08/15/44/banner-1504653_1280.png')", // Image path
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
      }}
    >
      <Stack
        sx={{
          textAlign: "center",
          alignItems: "center", // Center the text and button
        }}
        direction="row"
        spacing={2} // Adds vertical spacing between the text and the button
      >
        <Typography
          variant="h3"
          sx={{
            backgroundColor: "rgba(0,0,0,0.5)",
            padding: "10px 20px",
            borderRadius: "8px",
          }}
        >
          Welcome to My E-Commerce Store
        </Typography>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#1976d2",
            color: "white",
            padding: "10px 20px",
            fontSize: "16px",
            '&:hover': {
              backgroundColor: "#1565c0",
            }
          }}
        >
          Learn More
        </Button>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#1976d2",
            color: "white",
            padding: "10px 20px",
            fontSize: "16px",
            '&:hover': {
              backgroundColor: "#1565c0",
            }
          }}
        >
          Learn More
        </Button>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#1976d2",
            color: "white",
            padding: "10px 20px",
            fontSize: "16px",
            '&:hover': {
              backgroundColor: "#1565c0",
            }
          }}
        >
          Learn More
        </Button>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#1976d2",
            color: "white",
            padding: "10px 20px",
            fontSize: "16px",
            '&:hover': {
              backgroundColor: "#1565c0",
            }
          }}
        >
          Learn More
        </Button>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#1976d2",
            color: "white",
            padding: "10px 20px",
            fontSize: "16px",
            '&:hover': {
              backgroundColor: "#1565c0",
            }
          }}
        >
          Learn More
        </Button>
        
      </Stack>

      
    </Box>
    <Box>
    <Products/>

    </Box>
    </>
  );
  };
  
  export default Home;
  