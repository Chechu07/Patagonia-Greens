// import React, { useEffect, useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { Box, Typography, Button, IconButton, Drawer, List, ListItem, ListItemText, } from '@mui/material';
// import MenuIcon from '@mui/icons-material/Menu';



// function MenuAdmin() {
//   const [isDrawerOpen, setIsDrawerOpen] = useState(false);
//   const location = useLocation();
  
//   const salir =()=>{
//     localStorage.removeItem('userRole');
//     window.location.href = '/login'
//   };

//   const toggleDrawer = (open) => () => {
//     setIsDrawerOpen(open)
//   };

//   const isAdminPage = location.pathname === '/paneldeadministracion';

//   return (
//     <Box>
//       {isAdminPage && (
//         <Box display='flex' justifyContent='space-between' alignItems='center' p={2} sx={{ backgroundColor:'#f5f5f5'}}>
//         <Typography variant="h6">Panel de administración</Typography>
//         <IconButton onClick={toggleDrawer(true)}>
//           <MenuIcon />
//           </IconButton>
//     </Box>
//       )}
  
//       <Drawer 
//         anchor='left' 
//         open={isDrawerOpen} 
//         onClose={toggleDrawer(false)} 
//         sx={{
//           '& .MuiDrawer-paper':{
//             width:250,
//             backgroundColor:'rgb(165, 214, 167)',
//             height:'100vh'
//           }
//         }}>

//         <Box sx={{ width:250}} role='presentation' onClick={toggleDrawer(false)} onKeyDown={toggleDrawer(false)}>

//           <List>
//             <ListItem button component={Link} to='/tipodeingrediente' sx={{ color:'white',backgroundColor:'#81C784'}}>
//              <ListItemText primary='Tipo de Ingrediente' />
//             </ListItem>

//             <ListItem button component={Link} to='/crearingrediente' sx={{color:'white',backgroundColor:'#81C784'}}>
//              <ListItemText primary='Crear Ingrediente' />
//             </ListItem>

//             <ListItem button component={Link} to='/tipodeensalada' sx={{color:'white',backgroundColor:'#81C784'}}>
//              <ListItemText primary='Tipo de Ensalada' />
//             </ListItem>

//             <ListItem button component={Link} to='/ensaladas' sx={{color:'white', backgroundColor:'#81C784'}}>
//              <ListItemText primary='Ensalada' />
//             </ListItem>

//             <ListItem button component={Link} to='/verpedidos' sx={{color:'white',backgroundColor:'#81C784'}}>
//              <ListItemText primary='Ver Pedidos' />
//             </ListItem>

//             <ListItem button onClick={salir} sx={{color:'white',backgroundColor:'#81C784'}}>
//               <ListItemText primary="Salir" />
//             </ListItem>
//           </List>
//         </Box>
//       </Drawer>
//     </Box>
//   );
// }

// export default MenuAdmin;