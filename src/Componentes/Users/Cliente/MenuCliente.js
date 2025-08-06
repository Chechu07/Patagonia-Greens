import { Link } from "react-router-dom";
import { Box, Button } from '@mui/material';
import { Logout as LogoutIcon } from '@mui/icons-material';
import MobileMenu from '../MobileMenu';
import { LoginContext } from "../../../Contexto/LoginContext";
import React, { useContext } from "react";


function MenuCliente(){
  const { logout } = useContext(LoginContext);
  const salir = () =>{
    localStorage.removeItem('userRole');
    logout();
    window.location.href = '/login'
    }

  return(
    <Box 
      display='flex' flexDirection='column' alignItems='center' gap={2}
      sx={{ padding:2, justifyContent:'center'}}>
        
        <Box sx={{ position:'absolute', top:0, left:0, zIndex:1000}}>
        <MobileMenu />
        </Box>
      

        <Box display='flex' gap={2} sx={{ marginTop:2,  flexDirection: { xs: 'column', sm: 'row' }, alignItems:'center'}}>
         <Link to='/CrearPedido'>
          <Button variant="contained" color="success" sx={{ minWidth:180}}>Realice su pedido
          </Button>
         </Link>
         
         <Link to='/VerPedidos'>
          <Button variant="contained" color="success" sx={{ minWidth:{xs:'100%', sm:180}, padding: {xs:1, sm:'auto'}}}>
            Vea su pedido 
          </Button>
         </Link>
        </Box> 
        
        <Box sx={{ width:'100%', paddingX:2, marginTop:4}}>
         <Button variant="contained" color="error" fullWidth startIcon={<LogoutIcon />} onClick={salir} sx={{ marginTop:4, padding:{xs:1, sm: 'auto'}}}>Salir</Button>
        </Box>
         

        <Box sx={{ flexGrow: 1 }} />
    </Box>
     
    )
}

export default MenuCliente