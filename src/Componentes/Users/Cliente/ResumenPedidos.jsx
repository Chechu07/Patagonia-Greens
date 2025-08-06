import React from "react";
import { List, ListItem, Modal, Box, Typography, Button } from "@mui/material";

const ResumenPedidos = ({ open, onClose, pedidos, ingredientes}) => {
  const obtenerNombresIngredientes = (ids) => {
    if(!Array.isArray(ids) || !ingredientes){
      return [];
    }
    return ids.map((id) => {
      const ingrediente = ingredientes.find((ing) => ing.id === id);
      return ingrediente ? ingrediente.value : "";
    });
  };

  const precioEnsaladaBasica = 5000;
  const precioEnsaladaConProteina = 6000

  const calcularCostoTotal = (pedidos) => {
    if (!Array.isArray(pedidos) || pedidos.length === 0) {
      return 0;
  }
    let costoTotal = 0;
    pedidos.forEach((pedido) => { 
    if(pedido.proteinasSeleccionadas && pedido.proteinasSeleccionadas.length > 0) {
      costoTotal += precioEnsaladaConProteina;
    } else{
      costoTotal += precioEnsaladaBasica;
    }
  });
  return costoTotal;
  };
 

  return (
    <Modal open={open} onClose={onClose} >
    <Box sx={{
      backgroundColor: "white",
      padding: 4,
      borderRadius: 2,
      boxShadow: 24,
      width: "90%",
      maxWidth: 500,
      margin: "20px auto",
      textAlign: "left",
      overflowY: "auto",
      display: "flex",
      flexDirection: "column",
      maxHeight: "80vh",
    }}>
      <Typography variant="h6" component="h2" 
      sx={{ 
        marginBottom: 2,
        margin: '-20px 0px 0px',
        fontFamily: 'Roboto, Helvetica, Arial, sans-serif', 
        lineHeight: '1.6',
        letterSpacing: '0.0075em',
        color: 'white',
        padding: '8px',
        backgroundColor: 'rgb(143, 209, 79)',
        fontSize: '18px',
        fontWeight: '700',}}>
          Resumen del pedido
      </Typography>

    {pedidos && pedidos.map ((pedido, index) => ( 
       pedido && ( 
      <Box key={index} sx={{marginBottom: 2}}>
         <Typography variant="subtitle1" sx={{ fontWeight: "bold", marginTop: 2 }}>
                Ensalada {index + 1}:
        </Typography>

        <Typography variant="subtitle1" sx={{ fontWeight: "bold", marginTop: 2 }}>
          Hojas:
        </Typography>
      <List>
        <ListItem>{obtenerNombresIngredientes(pedido.hojasSeleccionadas).join(', ')}</ListItem>
      </List>

      <Typography variant="subtitle1" sx={{ fontWeight: "bold", marginTop: 2 }}>
        Ingredientes:
      </Typography>
      <List>
        <ListItem>{obtenerNombresIngredientes(pedido.ingredientesSeleccionados).join(', ')}</ListItem>
      </List>
      
      <Typography variant="subtitle1" sx={{ fontWeight: "bold", marginTop: 2 }}>
        Proteínas:
      </Typography>
      <List>
        <ListItem>{obtenerNombresIngredientes(pedido.proteinasSeleccionadas).join(', ')}</ListItem>
      </List>

      <Typography variant="subtitle1" sx={{ fontWeight: "bold", marginTop: 2 }}>Aderezos:</Typography>
      <List>
        <ListItem>{obtenerNombresIngredientes(pedido.aderezosSeleccionados).join(', ')}</ListItem>
      </List>
      </Box>
       )
    ))}
      <Typography variant="h6" sx={{ marginTop: 2, fontWeight:'bold', fontSize:'1rem', color:'grey'}}>Su total es de:<span style={{ color: 'green', fontSize: "1em", fontWeight: "bold"}}>${calcularCostoTotal(pedidos)}</span>
      </Typography>
     </Box>
    </Modal>
    
  );
};

export default ResumenPedidos;