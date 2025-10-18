import { Box, Button, Typography, Stack } from "@mui/material";
import Products from "./Products";
import PetDictionary from "../components/PetDictionary";
import welcomeImg from "../assets/Welcome to PraniVerse 2.png";

const Home = () => {
  return (
    <>
    <Box
      sx={{
        width: "100%",
        height: 600, // fixed height to match 1920x820
        minHeight: 600,
        backgroundImage: `url(${welcomeImg})`, // Image path
        // keep the background at fixed pixel dimensions so it doesn't scale/crop
        backgroundSize: '1600px 600px',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center top',
        // fixed attachment keeps the image positioned relative to the viewport
        backgroundAttachment: 'scroll',
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        // responsive fallback: on narrow screens switch to cover so layout remains usable
        '@media (max-width: 1000px)': {
          backgroundSize: 'cover',
          backgroundAttachment: 'scroll',
          height: 400,
          minHeight: 400,
        }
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
        
        
      </Stack>

      
    </Box>
    <PetDictionary />
    <Box>
    <Products/>

    </Box>
    </>
  );
  };
  
  export default Home;
  