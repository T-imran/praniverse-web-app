import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Box, Card, CardMedia, CardContent, Typography, Button } from '@mui/material';

const data = {
  cat: {
    title: 'Cat',
    image: 'https://images.pexels.com/photos/45201/kitty-cat-kitten-pet-45201.jpeg',
    description: 'Cats are small, carnivorous mammals. They are valued by humans for companionship and their ability to hunt vermin.'
  },
  dog: {
    title: 'Dog',
    image: 'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg',
    description: 'Dogs are domesticated mammals, not natural wild animals. They were originally bred from wolves.'
  },
  fish: {
    title: 'Fish',
    image: 'https://images.pexels.com/photos/128756/pexels-photo-128756.jpeg',
    description: 'Fish are gill-bearing aquatic craniate animals that lack limbs with digits.'
  },
  bird: {
    title: 'Bird',
    image: 'https://images.pexels.com/photos/20787/pexels-photo.jpg',
    description: 'Birds are a group of warm-blooded vertebrates constituting the class Aves.'
  }
};

const PetDictionaryDetail = () => {
  const { pet } = useParams();
  const entry = data[pet];

  if (!entry) {
    return <Typography variant="h5" textAlign="center">No information found for "{pet}"</Typography>;
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', padding: '20px' }}>
      <Card sx={{ maxWidth: 700 }}>
        <CardMedia component="img" height="350" image={entry.image} alt={entry.title} />
        <CardContent>
          <Typography variant="h4">{entry.title}</Typography>
          <Typography variant="body1" sx={{ marginTop: 2 }}>{entry.description}</Typography>
          <Box sx={{ marginTop: 2 }}>
            <Button component={Link} to="/" variant="contained">Back to Home</Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default PetDictionaryDetail;
