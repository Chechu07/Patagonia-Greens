import React from 'react';
import { Link, Box, Button }from '@mui/material/';
import HomeLogo from '../../assets/logo.png'
import useMediaQuery from '@mui/material/useMediaQuery';
import MobileMenu from '../Users/MobileMenu';
import Inicio from './Inicio';
import { useNavigate } from 'react-router-dom';


export default function Home() {
  const navigateHome = useNavigate();
  const isMobile = useMediaQuery('(max-width:768px)');
  const isTablet = useMediaQuery('(max-width:900px)');

  const handleClickIngreso = () => {
    navigateHome('/login')
  }

  const handleClickRegister = () => {
    navigateHome('/registro')
  };

  

  return (
    <Box>
    <Box sx={{
      backgroundColor:'#82CD47',
      display:'flex',
      flexDirection: isMobile ? 'column' : 'row',
      padding: isMobile ? '10px' : '10px 20px',
      alignItems:'center',
      justifyContent: isMobile ? 'center' : 'space-between',

    }}
    >
      <img src={HomeLogo} alt="logo-register"
            style={{
              width:isMobile ? '90px' : '130px',
              marginBottom:isMobile ? '10px': '20px',
              margin:'10px',      
      }} />

    {!isMobile && (  
    <Box sx={{
      display:'flex',
      alignItems:'center',
      gap:isTablet ? '10px' : '15px',
      marginLeft:'auto',
      flexDirection:'row',
    }}>

      
      <Link to='/home' underline="hover" color="inherit" 
      sx={{
        margin:'7px',
        fontSize:isTablet ? '16px' : '20px',
        fontWeight:'600',
        cursor:'pointer',
        color:'black',
        '&:hover':{
          color:'white'
        }
      }}>Inicio</Link>
    
      <Link underline="hover" color="inherit" href="/dondeEstamos"
      sx={{
        margin:'7px',
        fontSize:isTablet ? '16px' : '20px',
        fontWeight:'600',
        color:'black',
        '&:hover':{
          color:'white'
        }
      }}>¿Donde Estamos?</Link>
      
      <Link underline="hover" color="inherit" href="/quienessomos"
      sx={{
        margin:'7px',
        fontSize:isTablet ? '16px' : '20px',
        fontWeight:'600',
        color:'black',
        '&:hover':{
          color:'white'
        }
      }}>¿Quiénes Somos?</Link>

      <Button onClick={handleClickIngreso} variant="contained" color="success"
      sx={{
        margin:'3px',
        fontSize:'13px',
        fontWeight:'600',
        backgroundColor:'#5BB318',
        '&:hover':{
          backgroundColor:'#7DCE13'
        }
      }}>Ingresar</Button>
      
      <Button onClick={handleClickRegister} variant="contained"
      sx={{
        margin:'3px',
        fontSize:'13px',
        fontWeight:'600',
        backgroundColor:'#EAE509',
        '&:hover':{
          backgroundColor:'#FEEC37'
        }
      }}>Registrarse</Button>
      </Box>  
      )} 
      
    </Box>
   
   <Box sx={{ padding:isMobile ? '10px' : '20px'}}>
    <Inicio  />
   </Box>
    </Box>
  )
}
