import React from 'react';
import { Box, Grid, Card, CardActionArea, CardContent, CardMedia, Typography, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import catImg from '../assets/CAT.png';
import dogImg from '../assets/DOG.jpg';
import fishImg from '../assets/FISH 4.png';
import birdImg from '../assets/BIRD 2.png';

const items = [
  { key: 'cat', title: 'Cat', image: catImg },
  { key: 'dog', title: 'Dog', image: dogImg },
  { key: 'fish', title: 'Fish', image: fishImg },
  { key: 'bird', title: 'Bird', image: birdImg },
];

const PetDictionary = () => {
  const navigate = useNavigate();
  const theme = useTheme();

  const bgFor = (key) => {
    // return different colors per pet; prefer theme tokens where sensible
    if (key === 'cat') return '#FAE4B3'; // soft green-ish
    if (key === 'dog') return '#EBB962'; // secondary (soft pink)
    if (key === 'fish') return '#896C6C'; // primary (muted maroon)
    if (key === 'bird') return '#FFF7E6'; // light warm
    return theme.palette.background.default;
  }

  return (
    <Box sx={{ width: '100%', padding: '40px 10%', boxSizing: 'border-box' }}>
      <Typography variant="h4" sx={{ textAlign: 'center', marginBottom: 3 }}>Pet Dictionary</Typography>
      <Grid container spacing={3} justifyContent="center">
        {items.map((it) => (
          <Grid item key={it.key} xs={12} sm={6} md={3}>
            <Card sx={{ bgcolor: bgFor(it.key) }}>
              <CardActionArea
                onClick={() => navigate(`/dictionary/${it.key}`)}
                disableRipple
                disableTouchRipple
                sx={{
                  '&:hover': { backgroundColor: 'transparent' },
                  // hide internal ripple/focus highlight layers
                  '& .MuiTouchRipple-root': { display: 'none' },
                  '& .MuiCardActionArea-focusHighlight': { display: 'none', backgroundColor: 'transparent' },
                }}
              >
                <CardMedia
                  component="img"
                  height="160"
                  image={it.image}
                  alt={it.title}
                  sx={{ objectFit: 'contain', bgcolor: bgFor(it.key) }}
                />
                <CardContent>
                  <Typography variant="h6" textAlign="center">{it.title}</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default PetDictionary;
