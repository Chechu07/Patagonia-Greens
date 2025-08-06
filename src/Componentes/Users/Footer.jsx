import React from 'react';
import {Typography, Box, Grid}  from '@mui/material';
import CopyrightIcon from '@mui/icons-material/Copyright';
import AddIcCallIcon from '@mui/icons-material/AddIcCall';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import StoreIcon from '@mui/icons-material/Store';




export default function Footer() {
  return (
  <Box sx={{
    padding:'2rem',
    marginTop:'40px',
    backgroundColor:'#82CD47',
  }}>
    <Grid container spacing={4} justifyContent='center'>

    <Grid item xs={12} md={4}>
     <Typography variant='h6'
    sx={{
      // fontSize:'1.2rem',
      display:'flex',
      fontWeight:'700',
      alignItems:'center',
      marginBottom:'10px',
      color:'white',
    }}><LocationOnIcon sx={{ marginRight:'8px'}} />Dirección</Typography>
    <Typography
      sx={{ fontSize:'1rem',
        lineHeight:'1.6',
        color:'#F5F5F5',}}>Lago Esperanzas n° 2129, entre Lago Futalaufquen y Avenida Almirante Brown</Typography>
    </Grid>

    <Grid item xs={12} md={4}>
    <Typography variant='h6'
    sx={{
      fontWeight:'700',
      display:'flex',
      alignItems:'center',
      marginBottom:'10px',
      color:'#F5F5F5',
    }}><StoreIcon sx={{ marginRight:'8px'}} />Horario de atención</Typography>
    <Typography  sx={{ 
      fontSize:'1rem',
      lineHeight:'1.6',
      color:'#F5F5F5',
    }}>de Lunes a Viernes de 11:30hs a 14hs y de 20:30hs a 22hs</Typography>
    </Grid>

    <Grid item xs={12} md={4}>
    <Typography variant='h6'
    sx={{
      fontWeight:'700',
      display:'flex',
      alignItems:'center',
      marginBottom:'10px',
      color:'white',
    }}> <AddIcCallIcon sx={{ marginRight:'8px'}} />Contacto</Typography>
    <Typography  sx={{
              fontSize: '1rem',
              lineHeight: '1.6',
              color: '#F5F5F5',
            }}>+54 297-4601617</Typography>
    </Grid>
    </Grid>
  

    <Box sx={{
      textAlign:'center',
      marginTop:'2rem',
      borderTop: '1px solid #ffffff33',
      paddingTop: '1rem',
    }}>
    <Typography variant="h6"
      sx={{
        fontWeight:'700',
        fontSize:'1.2rem',
        display:'flex',
        alignItems:'center',
        justifyContent:'center',
        color:'#FFFFFF'
      }}>
       patagoniagreens.com
    </Typography>
    <CopyrightIcon 
       sx={{
        marginLeft:'8px',
        fontSize:'1.2rem',
        color:'#FFFFFF'
       }}/>
    </Box>
  </Box>
  )
}

