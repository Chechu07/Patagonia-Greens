import React, { useEffect, useState} from 'react';
import { Box, TextField, Button, List, ListItem, ListItemText, Typography, Modal } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CrearIngrediente from './CrearIngrediente';


function TipoDeIngrediente() {
  const [nuevoTipo, setNuevoTipo] = useState('');
  const [tipos, setTipos] = useState([]);
  const [step, setStep] = useState(1);
  const [openModal, sEtOpenModal] = useState(false);
  const [editTipo, setEditTipo] = useState(null);
  
 
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:8080/ingredientstype');
        const data = await response.json();
        setTipos(data);
      } catch (error) {
        console.error('Error al obtener los tipos de ingredientes:', error)
      }
    };
    fetchData();
  }, [])
  
  const handleAgregar = async () => {
    try{
      const response = await fetch('http://localhost:8080/ingredientstype', {
        method:'POST',
        headers:{'Content-type': 'application/json'},
        body: JSON.stringify({ value:nuevoTipo })
    });
    const data = await response.json();
    setTipos([...tipos, data]);
    setNuevoTipo('');
    console.log('Tipo de ingrediente agregado:', data);
   
  } catch(error) {
     console.error('Error al agregar el tipo de ingrediente:', error);
  }
};

 const handleRemover = async(id) => {
  try {
    await fetch(`http://localhost:8080/ingredientstype/${id}`, {
      method:'DELETE',
    });
    setTipos(tipos.filter((tipo) => tipo.id !== id));
  } catch (error) {
    console.error(`Error al eliminar el tipo de ingrediente con ID ${id}`)
  }
 };

 const handleAbrirModal = (tipo) => {
  setEditTipo(tipo);
  sEtOpenModal(true);
 };

 const handleCerrarModal = () => {
  sEtOpenModal(false);
  setEditTipo(null)
 }

 const handleGuardarCambios = async () => {
  if(!editTipo) return;

  try {
    const response = await fetch(`http://localhost:8080/ingredientstype/${editTipo.id}`, {
      method:'PUT',
      headers:{'Content-Type': 'application/json'},
      body:JSON.stringify({value:editTipo.value}),
    });
    if(response.ok) {
      setTipos(tipos.map((tipo) => (tipo.id === editTipo.id ? editTipo : tipo)));
      handleCerrarModal();
    }
  } catch (error) {
    console.error('Error al guardar los cambios:', error)
  }
 };

const handleContinuar = () => {
  setStep(2);
};

 
  return (
    <Box sx={{ display:'flex', flexDirection:'column', gap:4, p:2, width:'100%', maxWidth:950, margin:'0 auto'}}>
      {step === 1 && ( 
        <Box sx={{ display:'flex', flexDirection:'column', gap:4}}>
  
      <Box sx={{
        backgroundColor:'#f0f0f0',
        padding:3,
        borderRadius:2,
        boxShadow:2,
        textAlign:'center'
      }}>
        <Typography variant='h6' align='center' sx={{ color:'grey', fontWeight:'bold', mb:2}}>Agregar tipo de ingrediente</Typography>
        <TextField
          label='Agregar tipo'
          value={nuevoTipo}
          onChange={(e) => setNuevoTipo(e.target.value)}
          fullWidth
          sx={{mb:2}} />

          <Button 
           variant='contained'
           sx={{ backgroundColor:'#28a745', '&:hover': {backgroundColor:'#218838'}}}
           onClick={handleAgregar}>Agregar</Button>
      </Box>

      <Box sx={{
        backgroundColor:'#f0f0f0',
        padding:3,
        borderRadius:2,
        boxShadow:2,
        textAlign:'center'
      }}>
        <Typography variant='h6' align='center' sx={{ color:'grey', fontWeight:'bold', md:2 }}>Lista de Tipos de ingredientes</Typography>
        <List>
          {tipos.map((tipo, index) => (
            <ListItem key={tipo.id} disableGutters>
              <ListItemText primary={tipo.value} sx={{ color: '#757575' }} />
              <Button variant='outlined' sx={{ color:'#28a745', borderColor:'#28a745', '&:hover':{backgroundColor:'#e6f4ea', borderColor:'#218838'}, mr:1 }}
              onClick={() => handleAbrirModal(tipo)}>Editar</Button>

              <Button variant='outlined' sx={{
                color: '#dc3545',
                borderColor:'#dc3545',
                  '&:hover':{
                backgroundColor:'#f8d7da',
                borderColor:'#c82333' }}}
                onClick={() => handleRemover(tipo.id)}>Remover</Button>
            </ListItem>
          ))}
        </List>
      </Box>
      
     { tipos.length > 0 && ( 
      <Button variant='contained'
       sx={{ display:'flex', alignItems:'center', backgroundColor:'#28a745', '&:hover':{backgroundColor:'#218838'},
       mt:3
      }}
      onClick={() => setStep(2)}>
        Ingredientes
        <ArrowForwardIcon sx={{marginLeft:'8px'}} /> 
      </Button>
      )}
    </Box>
  )}

  {step === 2 &&  <CrearIngrediente /> }

  <Modal open={openModal} onClose={handleCerrarModal}>
    <Box sx={{ 
      position:'absolute', 
      top:'50%', 
      left:'50%', 
      transform:'translate(-50%, -50%)', 
      backgroundColor:'white', 
      boxShadow:24, 
      p:4, 
      borderRadius:2, 
      width:400,
      border:'1px solid #ccc'}}>
      <Typography variant='h6' sx={{ mb:2 }}>Editar tipo de ingrediente</Typography>
      <TextField label='Nombre del tipo' value={editTipo?.value || ''} onChange={(e) => setEditTipo({...editTipo, value:e.target.value})} fullWidth sx={{ mb:2 }} />
      
      <Button variant='contained' sx={{ backgroundColor:'#28a745', '&:hover': { backgroundColor: '#218838' }, mr: 2}} onClick={handleGuardarCambios}>Guardar cambios</Button>

      <Button variant='outlined' onClick={handleCerrarModal}>Cerrar</Button>

    </Box>
  </Modal>
    </Box>
  );
}

export default TipoDeIngrediente;





































































































































