import React, { useEffect, useState } from "react";
import { List, ListItem, Modal, Box, Typography, Button, Snackbar, Alert } from "@mui/material";


const FinalizarPedido = ({ open, onClose, onClosePadre, pedidos, ingredientes}) => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  console.log("FinalizarPedido open:", open);

  const guardarPedido = async() => {
    console.log("Pedidos a guardar:", pedidos);
    try{
      const saladData = {
        saladType: null, // o el tipo de ensalada
        ingredients: pedidos.flatMap(pedido => [
            ...pedido.hojasSeleccionadas,
            ...pedido.ingredientesSeleccionados,
            ...pedido.proteinasSeleccionadas,
            ...pedido.aderezosSeleccionados,
        ]),
    };
      const response = await fetch('http://localhost:8080/order', {
        method:'POST',
        headers:{ 'Content-Type':'application/json'},
        body:JSON.stringify(saladData),
      });

      if(response.ok){
        console.log("Pedido guardado con éxito");
        setSnackbarOpen(true);
        onClose();
        onClosePadre();
      }else {
        console.error("Error al guardar el pedido:", response.status);
      }
     } catch(error) {
        console.error('Error de red:', error);
      }
    }
  
  
  return (
   <>
    <Modal open={open} onClose={onClose}>
      <Box sx={{ backgroundColor: "white",padding: 4,
        borderRadius: 2, boxShadow: 24, width:"90%",
        maxWidth: 500,margin: "auto",textAlign: "left",
        overflowY: "auto",margin: "20px auto",display: "flex",
        flexDirection: "column",maxHeight: "80vh", }}>
  

   <Box sx={{ marginTop:4, display:'flex', justifyContent:'space-around'}}>
      <Button variant="contained" color="secondary" onClick={guardarPedido}  sx={{
        backgroundColor: "#258d19",
        color: "white",
          "&:hover": { backgroundColor: "#4ea93b" },
          }}>Confirmar pedido</Button>

      <Button onClick={() => {onClose(); onClosePadre()}}  
        sx={{
          backgroundColor: "#258d19",
          color: "white",
            "&:hover": { backgroundColor: "#4ea93b" },
          }}>Cerrar</Button>
        </Box>   
      </Box>
      </Modal>

      <Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={() => setSnackbarOpen(false)} message="Pedido guardado con éxito" />
    </>
     
  );
};
export default FinalizarPedido;