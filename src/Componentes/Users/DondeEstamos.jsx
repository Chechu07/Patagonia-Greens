import React from 'react';
import {Box, Typography, Button} from '@mui/material';
import RoomIcon from '@mui/icons-material/Room';
import MobileMenu from './MobileMenu';

export default function DondeEstamos() {
  return (
    <Box sx={{
      padding:'2rem',
      backgroundColor:'#F5F5F5',
      minHeight:'100vh',
      display:'flex',
      flexDirection:'column',
      alignItems:'center',
    }}>
    
      
    <Typography sx={{
      textAlign:'center',
      fontSize:'1.5rem',
      fontWeight:'bold',
      color:'black',
      marginBottom:'1rem'
    }}>¿Dónde nos encontramos?</Typography>
    
    <Box sx={{ 
      width:'100%',
      maxWidht:'600px',
      height:'300px',
      borderRadius:'8px',
      overflow:'hidden',
      boxShadow:'0 4px 8px rgba(0, 0, 0, 0.2)',
    }}>

    <iframe
      title='Ubicación en mapa'
      src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3150.9878440284975!2d-67.55852508468012!3d-45.9223061791077!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xbde5ac88fe928999%3A0xed5f29d57d4c40d!2sLago%20Esperanzas%202129%2C%20U9001CIC%20Rada%20Tilly%2C%20Chubut!5e0!3m2!1ses!2sar!4v1698384978287!5m2!1ses!2sar'
      style={{
        border:'none',
        width:'100%',
        height:'100%',
      }}
      loading='lazy'
      referrerPolici='no-referrer-when-downgrade' />
    </Box>
    </Box>
    
  )
}
