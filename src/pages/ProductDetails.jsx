import { useParams } from "react-router-dom";
import { Box, Typography, Button, Card, CardMedia, CardContent } from "@mui/material";

// Sample product data
const products = [
  { id: 1, name: "Product 1", image: "/product1.jpg", price: "$20", description: "This is product 1 description." },
  { id: 2, name: "Product 2", image: "/product2.jpg", price: "$25", description: "This is product 2 description." },
  { id: 3, name: "Product 3", image: "/product3.jpg", price: "$30", description: "This is product 3 description." },
  { id: 4, name: "Product 4", image: "/product4.jpg", price: "$35", description: "This is product 4 description." }
];

const ProductDetails = () => {
  const { id } = useParams(); // Get product ID from URL
  const product = products.find((p) => p.id === parseInt(id)); // Find the product by ID

  if (!product) {
    return <Typography variant="h4" textAlign="center">Product not found!</Typography>;
  }

  return (
    <Box sx={{ display: "flex", justifyContent: "center", padding: "20px" }}>
      <Card sx={{ maxWidth: 500, textAlign: "center" }}>
        <CardMedia component="img" height="300" image={product.image} alt={product.name} />
        <CardContent>
          <Typography variant="h4">{product.name}</Typography>
          <Typography variant="h6" color="textSecondary">{product.price}</Typography>
          <Typography variant="body1" sx={{ marginTop: "10px" }}>{product.description}</Typography>
          <Button variant="contained" color="primary" sx={{ marginTop: "10px" }}>
            Add to Cart
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ProductDetails;
