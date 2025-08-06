import React, { useState, useEffect } from "react";
import { Box, Typography, List, ListItem, Modal, ListItemText, Step, Stepper, StepLabel, Button, CircularProgress, FormControlLabel, Checkbox, Snackbar } from "@mui/material";
import ResumenPedidos from "./ResumenPedidos";
import CrearPedido from "./CrearPedido";


const PasosPedido = ({ open, onClose, pedido,actualizarSeleccion, abrirFinalizarModal, setPedido, ingredientes, ingredienteTypes, agregarPedido }) => {
  const [tipoEnsalada, setTipoEnsalada] = useState("");
  const pasosBase = ['Hojas', 'Ingredientes', 'Aderezos'];
  const pasosConProteina = ['Hojas', 'Ingredientes', 'Proteinas', 'Aderezos'];
  const [activeStep, setActiveStep] = useState(0); 
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [resumenModalOpen, setResumenModalOpen] = useState(false);

  
  const handleNext = () => {
    if(activeStep === 0 && (!pedido.hojasSeleccionadas  || pedido.hojasSeleccionadas.length === 0)){
      setSnackbarOpen(true);
      return;
   }
    if(activeStep === 1 && (!pedido.ingredientesSeleccionados || pedido.ingredientesSeleccionados.length === 0)){
       setSnackbarOpen(true);
       return;
    }
   if(pasos.length > 3 && activeStep === 2 && (!pedido.proteinasSeleccionadas || pedido.proteinasSeleccionadas.length === 0)){
  
    setSnackbarOpen(true);
    return
   }
   if(pasos.length > 3 && activeStep === 3 && (!pedido.aderezosSeleccionados || pedido.aderezosSeleccionados.length === 0)){
    setSnackbarOpen(true);
    return;
   }
    if(activeStep < pasos.length - 1) {
      setActiveStep((prevStep) => prevStep + 1 );
    } else{
      agregarPedido();
    }
  } 
 
  const handleBack = () => {
    if(activeStep > 0) setActiveStep((prevStep) => prevStep - 1);
  };

    useEffect(() => {
      const tipoGuardado = localStorage.getItem("tipoEnsalada") 
      if(tipoGuardado){
        setTipoEnsalada(tipoGuardado);
      }
      }, []);
    
  const pasos = tipoEnsalada === 'Con Proteína' ? pasosConProteina : pasosBase;
      
  const handleSelectItem = (type, itemId) => {
    let newSelection = { ...pedido };
    
    if(type === 'hojas') {
      newSelection.hojasSeleccionadas = [itemId];
    }else if(type === 'ingredientes'){
      if (!Array.isArray(newSelection.ingredientesSeleccionados)) {
        newSelection.ingredientesSeleccionados = [];
      }
  const index = newSelection.ingredientesSeleccionados.indexOf(itemId);
      if(index > -1) {
        newSelection.ingredientesSeleccionados = newSelection.ingredientesSeleccionados.filter(id => id !== itemId);
      }else{
        newSelection.ingredientesSeleccionados = [...newSelection.ingredientesSeleccionados,itemId];
      }
      if(newSelection.ingredientesSeleccionados.length > 4){
        newSelection.ingredientesSeleccionados.splice(0, newSelection.ingredientesSeleccionados.length -4);
      }
      } else if(type === 'proteinas'){
        newSelection.proteinasSeleccionadas = [itemId];
       
      }else if(type === 'aderezos') {
  const index = newSelection.aderezosSeleccionados.indexOf(itemId);
      if (index > -1) {
        newSelection.aderezosSeleccionados.splice(index, 1);
      } else {
        newSelection.aderezosSeleccionados.push(itemId);
      }
      if (newSelection.aderezosSeleccionados.length > 2) {
        newSelection.aderezosSeleccionados.splice(0, newSelection.aderezosSeleccionados.length - 2);
      }
    }
    setPedido(newSelection, () => { 
      actualizarSeleccion(
        newSelection.hojasSeleccionadas,
        newSelection.ingredientesSeleccionados,
        newSelection.proteinasSeleccionadas,
        newSelection.aderezosSeleccionados)
      })
    }

  const abrirResumenModal = () => {
    setResumenModalOpen(true);
  };

  const handleFinalizarPedido = () => {
    agregarPedido(); // Agrega el pedido al array pedidos
    abrirFinalizarModal(); // Abre el modal FinalizarPedido
};

  const renderContent = () => {
    switch(pasos[activeStep]){
      case 'Hojas':
        const ingredientesTypes = ingredientes.filter((ingrediente) => ingrediente.ingredientsType.value === 'Hojas');

      return (
        <div>
          <Typography sx={{color:'grey', fontSize:'0.8rem', marginBottom:2, textAlign:'left'}}>Seleccione un tipo de Hoja</Typography>
          
          <List>
            {ingredientesTypes.length > 0 ? (
              ingredientesTypes.map((ingrediente) => (
                <ListItem key={ingrediente.id} >
                <FormControlLabel control={
                  <Checkbox
                   checked={Array.isArray(pedido.hojasSeleccionadas) && pedido.hojasSeleccionadas.includes(ingrediente.id)} 
                   onChange={() => handleSelectItem('hojas', ingrediente.id)}
                   sx={{color:'green', '&.Mui-checked':{color:'green'}}}/>
                } 
                label={ingrediente.value}
                />
              </ListItem>
              ))
            ): null }
          </List>
        </div>
        );
       
      case 'Ingredientes':
        const ingredientesFiltrados = ingredientes.filter((ingrediente) => 
          ingrediente.ingredientsType.value !== 'Hojas' && ingrediente.ingredientsType.value !== 'Proteínas' &&
          ingrediente.ingredientsType.value !== 'Aderezos')
        
        return (
          <div>
            <Typography sx={{color:'grey', fontSize:'0.8rem', marginBottom:2,textAlign:'left'}}>Seleccione cuatro ingredientes</Typography>
          <List>
            {ingredientesFiltrados.length > 0 ? ( 
            ingredientesFiltrados.map((ingrediente) => (
              <ListItem key={ingrediente.id}>
                <FormControlLabel 
                  control={
                    <Checkbox 
                      checked={Array.isArray(pedido.ingredientesSeleccionados) && pedido.ingredientesSeleccionados.includes(ingrediente.id)}
                      onChange={() => handleSelectItem('ingredientes', ingrediente.id)}
                      sx={{color:'green', '&.Mui-checked':{color:'green'}}}/>
                  }
                  label={ingrediente.value}
                  />
              </ListItem>
            ))
          ) : null}
            {pedido.ingredientesSeleccionados.length > 4 && (
              <Typography color="error">Cobro adicional de $500 por cada ingrediente extra</Typography>
            )}
          </List>
          </div>
        );

      case 'Proteinas':
        const ingredientesProteina = ingredientes.filter((ingrediente) => ingrediente.ingredientsType.value === 'Proteínas');
        
        return (
          <div>
            <Typography sx={{color:'grey', fontSize:'0.8rem', marginBottom:2,textAlign:'left'}}>Seleccione una proteína</Typography>
          <List>
            {ingredientesProteina.length > 0 ? (
              ingredientesProteina.map((ingrediente) => (
                <ListItem key={ingrediente.id}>
                  <FormControlLabel 
                  control={ 
                    
                   <Checkbox 
                    checked={Array.isArray(pedido.proteinasSeleccionadas) && pedido.proteinasSeleccionadas.includes(ingrediente.id) }
                    
                    onChange={() => { 
                       handleSelectItem('proteinas', ingrediente.id)}}
                    sx={{color:'green', '&.Mui-checked':{color:'green'}}}
                   />
                  }
                  label={ingrediente.value}
                   />
                </ListItem>
              ))
            ) : null}
          </List>
          </div>
        );
      
      case 'Aderezos':
        const ingredientesAderezos = ingredientes.filter((ingrediente) => ingrediente.ingredientsType.value === 'Aderezos')
        return ( 
          <div>
            <Typography sx={{color:'grey', fontSize:'0.8rem', marginBottom:2,textAlign:'left'}}>Seleccione dos aderezos</Typography>
          <List>
            {ingredientesAderezos.length > 0 ? (
              ingredientesAderezos.map((ingrediente) => (
                <ListItem key={ingrediente.id}>
                  <FormControlLabel 
                   control ={
                    <Checkbox 
                     checked={pedido.aderezosSeleccionados.includes(ingrediente.id)}
                     onChange={() => handleSelectItem('aderezos', ingrediente.id)}
                     sx={{color:'green', '&.Mui-checked':{color:'green'}}} />
                   }
                    label={ingrediente.value}
                   />
                </ListItem>
              ))
            ) : null}
              {pedido.aderezosSeleccionados.length > 2 && (
                <Typography color="error">Cobro adicional de $500 por cada aderezo extra.</Typography>
              )}
          </List>
          </div>
        );

      default:
        console.log("Renderizando CrearPedido con ingredientes:", ingredientes);
        return <CrearPedido ingredientes={ingredientes} />
      }
   }

   const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
   }
    
  return (
   <>
    <Modal open={open} onClose={onClose}>

      <Box
        sx={{
          backgroundColor: "white",
          padding:4,
          borderRadius: 2,
          boxShadow: 24,
          width: '90%',
          maxWidth:500,
          margin: "auto",
          textAlign: "center",
          overflowY:'auto',
          margin: "20px auto", 
          display:'flex',
          flexDirection:'column',
          height:'80vh'
        }}
      >
        
      <Box sx={{
        position:'relative',
        margin:0,
        textAlign:'left', 
        width:'100%',
        backgroundColor:'#F1F1EC',
        boxShadow:'0px 4px 6px rgba(0, 0, 0, 0.1)'
        }}>
        <Typography variant="h6" 
        sx={{ 
          marginBotton:1,
          marginTop: '-20px',
          padding:'8px',
          backgroundColor:'rgb(143, 209,79)',
          fontSize:'18px',
          fontWeight:'bold',
          color:'white'
        }}>Armá tu propia ensalada</Typography>

        <List sx={{
          padding:'0 16px',
        }}>
           <ListItem sx={{marginTop:'-10px'}}> 
            <ListItemText primary={
              <Typography sx={{fontSize:'12px'}}>
                (1 base + 4 ingredientes + proteína(opcional) + aderezo)
             </Typography>
            }
            />
          </ListItem>

          <ListItem sx={{marginTop:'-18px'}}>
            <ListItemText primary={
              <Typography sx={{fontSize:'12px'}}>
              Ensalada básica:<span style={{color:'red', fontWeight:'bold'}}>$5000</span> 
              </Typography>
            }
            />
          </ListItem>

          <ListItem sx={{marginTop:'-18px'}}>
            <ListItemText primary={
              <Typography sx={{fontSize:'12px'}}>
              Ensalada con proteína: <span style={{color:'red', fontWeight:'bold'}}>$6000</span>
              </Typography> 
            }
            />
          </ListItem>
        </List>
      </Box>
 
     <Box sx={{ marginTop:3 }}>
      <Stepper activeStep={activeStep} alternativeLabel  sx={{ '.MuiStepConnector-line':{ borderColor:'grey'},
            '.MuiStepIcon-root.Mui-active':{ color:'green'},
            '.MuiStepIcon-root.Mui-completed':{ color:'#8FD14F'},
       }}>
        
        {pasos.map((label, index) => (
          <Step key={index}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      </Box>
 
    <Box sx={{display:'flex', flexDirection:'column', height:'100%'}}>
      <Box sx={{ marginTop: 3, minHeight:'150px', flexGrow:1}}>
        {renderContent()}
      </Box>

      <Box sx={{ display:'flex', justifyContent:'space-between', marginTop:2}}>
       <Button onClick={handleBack} disabled={activeStep === 0} sx={{color:'black', border:'1px solid black', fontWeight:'600'}}>Anterior</Button>

      {activeStep === pasos.length - 1 ? (
      <Button onClick={handleFinalizarPedido} sx={{ color: 'black', border: '1px solid black', fontWeight: '600' }}> Confirmar pedido</Button>
      ) : ( 
      <Button onClick={() => { handleNext()}}  
        sx={{color:'black', border:'1px solid black',fontWeight:'600'}}>
       Siguiente
       </Button>
  )}
      </Box>
      </Box>

      <Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={handleCloseSnackbar} message='¡Debes seleccionar los ingredientes correspondientes' severity='error' sx={{ bottom:80}} />

      </Box>
      </Modal>
      <Box sx={{ marginTop:'200px'}}> 
      </Box>

      <ResumenPedidos 
        open={resumenModalOpen}
        onClose={() => setResumenModalOpen(false)}
        pedido = {pedido}
        ingredientes={ingredientes} /> 
    </>
  );}
export default PasosPedido;