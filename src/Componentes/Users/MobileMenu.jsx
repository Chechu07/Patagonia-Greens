import React, { useState } from 'react';
import { IconButton, ListItemText, Box, List, ListItem, Drawer, useMediaQuery } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';


const MobileMenu = () => { 
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  const isMobile = useMediaQuery('(max-width:768px)');
  const isSpecificRoute = ['/quienesSomos', '/dondeEstamos', '/CrearPedido'].includes(location.pathname);

  const handleClickIngresar = () => {
    navigate('/login')
  }

  const handleClickRegistrate = () => {
    navigate('/registro')
  }
  
  const handleLogout = () => {
    localStorage.removeItem('userRole');
    // localStorage.removeItem(userName);
    navigate('/home');
  };

  const toogleDrawer = (open) => (e) => {
    if(e.type === 'keydown' && (e.key === 'Tab' || e.key === 'Shift')) {
        return;
    }
    setDrawerOpen(open)
  };

  const mobileMenu = (
    <Box
    sx={{ 
        width:250,
        height:'100%',
        backgroundColor:'#82CD47'
      }}
      role='presentation'
      onClick={toogleDrawer(false)}
      onKeyDown={toogleDrawer(false)}>
        
      <List>
       <ListItem button component='a' href='/home'
        sx={{
            marginBottom:'8px',
            color:'white',
            backgroundColor:'#8FD14F'
          }}>
        <ListItemText primary='Inicio' />
       </ListItem>

      <ListItem button component='a' href='/dondeEstamos'
       sx={{
        marginBottom:'8px',
        color:'white',
        backgroundColor:'#8FD14F'

      }}>
        <ListItemText primary='¿Dónde Estamos?' 
         sx={{
         marginBottom:'8px',
         color:'white',
         backgroundColor:'#8FD14F'
          }}/>
      </ListItem>

      <ListItem button component='a' href='/quienesSomos'
       sx={{
        marginBottom:'8px',
        color:'white',
        backgroundColor:'#8FD14F'
      }}>
        <ListItemText primary='¿Quiénes Somos?'
         sx={{
         marginBottom:'8px',
         color:'white',
         backgroundColor:'#8FD14F'
          }} />
      </ListItem>

      <ListItem button onClick={handleClickIngresar}
       sx={{
        marginBottom:'8px',
        color:'white',
        cursor:'pointer',
        backgroundColor:'#8FD14F'
      }}>
        <ListItemText primary='Ingresar' />
      </ListItem>

      <ListItem button onClick={handleClickRegistrate}
       sx={{
        
        color:'white',
        backgroundColor:'#8FD14F',
        cursor:'pointer'
      }}>
        <ListItemText primary='Registrarse' />
      </ListItem>

      <ListItem button onClick={handleLogout} sx={{
        marginTop:'auto',
        marginBottom:'8px',
        color:'white',
        backgroundColor:'#8FD14F',
        cursor:'pointer'
      }}>
        <ListItemText primary='Salir' />
        
      </ListItem>
     </List>
    </Box>
  );

  return (
    <>
    {(isMobile || isSpecificRoute) && ( 
    <>
    <IconButton onClick={toogleDrawer(true)} color='inherit'>
        <MenuOpenIcon />
    </IconButton>
    <Drawer anchor='left' open={drawerOpen} onClose={toogleDrawer(false)}>
        {mobileMenu}
    </Drawer>
    </>
  
    )}
    </>
  );
};


export default MobileMenu;