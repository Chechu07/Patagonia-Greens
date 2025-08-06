import * as React from 'react';
import { Box, Typography } from '@mui/material';

const images = [
  'https://i.pinimg.com/564x/72/53/0b/72530bd02c51287f54562450f877293a.jpg',

  'https://i.pinimg.com/736x/25/0e/b1/250eb11113452b2d4d881d92f07d7827.jpg',

  'https://i.pinimg.com/736x/2d/85/4a/2d854a57d5fd279be82973c8d6d5760a.jpg',

  'https://i.pinimg.com/736x/6f/4c/93/6f4c936f07aff790fc5c0a3fd3344f5d.jpg',

  'https://i.pinimg.com/736x/72/99/c6/7299c630b98d2ea95f44c3571477740e.jpg',
];

export default function Inicio() {
  const carouselRef = React.useRef(null);

  React.useEffect(() => {
    const interval = setInterval(() => {
      if (carouselRef.current) {
        carouselRef.current.scrollLeft += carouselRef.current.offsetWidth;
        
    
      if (carouselRef.current.scrollLeft >= carouselRef.current.scrollWidth - carouselRef.current.offsetWidth) {
          carouselRef.current.scrollLeft = 0;
        }
      }
    }, 3000);

    return () => clearInterval(interval); 
  }, []);

  return (
    <Box>
      <Typography sx={{
        textAlign:'center',
        fontWeight:'700',
        fontSize:'1.8rem',
        fontFamily:'-moz-initial',
        margin:'20px'
      }}>¿Qué deseas comer hoy?</Typography>
    <Box
      ref={carouselRef}
      sx={{
        display: 'flex',
        overflow: 'hidden',
        scrollBehavior: 'smooth',
        width: '100%',
        maxWidth: '800px',
        margin: '50px auto',
        borderRadius: '5px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
      }}
    >
      {images.map((image, index) => (
        <Box
          key={index}
          component="img"
          src={`${image}?w=800&fit=crop&auto=format`}
          alt={`Slide ${index + 1}`}
          sx={{
            minWidth: '100%',
            height: '400px',
            objectFit: 'cover',
          }}
        />
      ))}
    </Box>
    </Box>
  );
}
