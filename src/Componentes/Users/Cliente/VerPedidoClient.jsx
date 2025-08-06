import React, { useEffect, useState } from 'react';
import { Box, Typography, Card, CardActions, Button, Modal, CircularProgress} from '@mui/material';


const VerPedidoClient = () => {
  const [pedido, setPedido] = useState(null);
  const [openModal1, setOpenModal1] = useState(false);
  const handleOpenModal1 = () => setOpenModal1(true);
  const handleCloseModal1 = () => setOpenModal1(false);

  useEffect(() => {
    const pedidoGuardado = localStorage.getItem('pedidoSeleccionado');
    
    if(pedidoGuardado) {
      try{ 
      setPedido(JSON.parse(pedidoGuardado));
      } catch(error) {
      console.error('Error al parsear JSON:', error);
      setPedido(null);
    }
  } 
  },[]);

  return (
    <Box>
     <Card style={{ maxWidth:400, margin:'20px auto'}}>
     </Card>
  </Box>
  )
};

export default  VerPedidoClient;