import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';


function PanelDeAdministracion() {
    const location = useLocation();

    const salir =()=>{
        localStorage.removeItem('userRole');
        window.location.href = '/login'
          };
            
  return (
    <Box p={3} sx={{ 
        border: '1px solid #ccc',
        borderRadius:'8px',
        boxShadow:'0 4px 8px rgba(0, 0, 0, 0.1',
        backgroundColor:'#fff',
        maxWidth:'600px',
        margin:'auto',
        mt:4
    }}>
       {location.pathname === '/paneldeadministracion' && (
       <Typography variant='h4' gutterBottom sx={{ textAlign:'center', fontSize:'1.5rem', fontWeight:'600', color:'#666'}}>Bienvenido al Panel de Administración</Typography>
       )}
       
       <Box display='flex' flexDirection='column' gap={2}>

        <Button variant='contained' component={Link} to='/tipodeingrediente'
        sx={{
            fontWeight:600,
            color:'white',
            backgroundColor:'#81C784',
            '&:hover': {
                backgroundColor:'#8FD14F'
            }
        }}>Tipo de Ingrediente</Button>

        <Button variant='contained' component={Link} to='/crearingrediente' sx={{
            fontWeight:600,
            color:'white',
            backgroundColor:'#81C784',
            '&:hover': {
                backgroundColor:'#8FD14F'
            }
        }}>Crear Ingrediente</Button>

       

        <Button variant='contained' component={Link} to='/verpedidos' sx={{
            fontWeight:600,
            color:'white',
            backgroundColor:'#81C784',
            '&:hover': {
                backgroundColor:'#8FD14F'
            }
        }}>Ver Pedidos</Button>

        <Button variant='contained' onClick={salir} 
        sx={{
            fontWeight:600,
            color:'white',
            backgroundColor:'#81C784',
            '&:hover': {
                backgroundColor:'#8FD14F'
            }
        }}>Salir</Button>

       </Box>
    </Box>
  );
}



export default PanelDeAdministracion;