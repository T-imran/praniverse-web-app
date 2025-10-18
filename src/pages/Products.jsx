import { Box, Grid, Card, CardMedia, CardContent, Typography, Button } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";

const imageUrl = "https://images.pexels.com/photos/14998027/pexels-photo-14998027/free-photo-of-photo-of-a-digital-camera-and-a-small-black-camcorder.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
const products = [
  { id: 1, name: "Product", image: imageUrl, price: "$20" },
  { id: 2, name: "Product", image: imageUrl, price: "$25" },
  { id: 3, name: "Product", image: imageUrl, price: "$30" },
  { id: 4, name: "Product", image: imageUrl, price: "$30" },
  { id: 5, name: "Product", image: imageUrl, price: "$30" },
  { id: 6, name: "Product", image: imageUrl, price: "$30" },
  { id: 7, name: "Product", image: imageUrl, price: "$30" },
  { id: 8, name: "Product", image: imageUrl, price: "$30" },
  { id: 9, name: "Product", image: imageUrl, price: "$30" },
  { id: 10, name: "Product", image: imageUrl, price: "$30" },
  { id: 11, name: "Product", image: imageUrl, price: "$35" }
];

const Products = () => {
  return (
    <Box sx={{ width: "100%", paddingLeft: "25%", paddingRight:"25%" }}>
      <Typography variant="h4" sx={{ textAlign: "center", marginBottom: "20px" }}>
        Our Products
      </Typography>
      <Grid container spacing={3} justifyContent="center">
        {products.map((product) => (
          <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
            <Card sx={{ maxWidth: 300, margin: "auto" }}>
              <CardMedia component="img" height="200" image={product.image} alt={product.name} />
              <CardContent>
                <Typography variant="h6">{product.name +" "+ product.id}</Typography>
                <Typography variant="body1">{product.price}</Typography>
                <Button variant="contained" color="primary" component={Link}
                  to={`/product/${product.id}`} sx={{ marginTop: "10px" }}>
                  Buy Now
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Products;
