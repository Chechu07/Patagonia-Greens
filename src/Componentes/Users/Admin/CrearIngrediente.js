import React, { useEffect, useState } from 'react';
import {Box, Button, FormControl, MenuItem, TextField, Select, InputLabel, Typography, TableContainer, TableHead, TableRow, TableCell, TableBody, Table, Paper, Grid, Dialog, DialogActions, DialogContent, DialogTitle} from '@mui/material';


const CrearIngrediente = () =>  {
  const [tipoIngrediente, setTipoIngrediente] = useState('');
  const [tiposIngredientes, setTiposIngredientes] = useState([]);
  const [valorIngrediente, setValorIngrediente] = useState('');
  const [estadoIngrediente, setEstadoIngrediente] = useState('');
  const [precioIngrediente, setPrecioIngrediente] = useState('');
  const [ingredientes, setIngredientes] = useState([]);
  const [ingredienteEditando, setIngredienteEditando] = useState();
  const [openModal, setOpenModal] = useState(false);
 

  const fetchTiposIngredientes = async() => {
    try {
      const response = await fetch('http://localhost:8080/ingredientstype');
      const data = await response.json();
      setTiposIngredientes(data)
    } catch (error) {
      console.error('Error al cargar tipos de ingredientes:', error);
    }
  }; 

  const fetchIngredientes = async() => {
    try {
      const response = await fetch('http://localhost:8080/ingredients');
      const data = await response.json();
      console.log('ingredientes actualizados:', data);
      
      setIngredientes(data);
    } catch (error) {
      console.error('Error al obtener ingredientes:', error)
    }
  };

  useEffect(() => { 
    fetchTiposIngredientes();
    fetchIngredientes();
  }, []);


  const handleAgregarIngrediente = async() => {
    if(isNaN(precioIngrediente) || precioIngrediente <= 0) {
      alert('El precio debe ser un número positivo');
      return;
    }
    if(![0,1].includes(parseInt(estadoIngrediente, 10))) {
      alert('El estado debe ser 0 (Inactivo) o 1 (Activo)');
    }

  const nuevoIngrediente = {
    ingredientsType:{id: tipoIngrediente},
    value: valorIngrediente,
    status: parseInt(estadoIngrediente, 10),
    price: parseFloat(precioIngrediente),
  };

  try { 
    const response = await fetch('http://localhost:8080/ingredient', {
      method:'POST',
      headers:{'Content-Type': 'application/json'},
      body:JSON.stringify(nuevoIngrediente),  
    });
    
    if(response.ok) {
      setTipoIngrediente('');
      setValorIngrediente('');
      setEstadoIngrediente('');
      setPrecioIngrediente('');
      await fetchIngredientes();
      setOpenModal(false);
    } else {
      alert('Error al agregar el ingrediente');
    }
  } catch (error) {
    console.error('Error al realizar la solicitud:', error)
    alert('Hubo un problema al cargar el ingrediente')
  }
};

const handleEditarIngrediente = (ingrediente) => {
  setIngredienteEditando(ingrediente);
  setTipoIngrediente(ingrediente.ingredientsType?.id);
  setValorIngrediente(ingrediente.value || '');
  setEstadoIngrediente(ingrediente.status !== undefined ? String(ingrediente.status) : '');
  setPrecioIngrediente(ingrediente.price ? String(ingrediente.price) : '');
  setOpenModal(true);
};

const handleActualizarIngrediente = async() => {
  if(!tipoIngrediente || !valorIngrediente || !estadoIngrediente || !precioIngrediente) {
    alert('Por favor, completa todos los campos');
    return;
}

const ingredienteActualizado = {
  ingredientsType:{id: tipoIngrediente },
  value: valorIngrediente,
  status: parseInt(estadoIngrediente, 10),
  price: parseFloat(precioIngrediente),
};

try {
  console.log("Datos enviados", ingredienteActualizado);
  const response = await fetch(`http://localhost:8080/ingredient/${ingredienteEditando.id}`, {
    method: 'PUT',
    headers:{ 'Content-Type': 'application/json'},
    body:JSON.stringify(ingredienteActualizado),
  });
  if(response.ok) {
    setIngredienteEditando();
    setTipoIngrediente('');
      setValorIngrediente('');
      setEstadoIngrediente('');
      setPrecioIngrediente('');
    await fetchIngredientes();
    setOpenModal(false);
  }
} catch (error) {
  console.error('Error al realizar la solicitud:', error);
}
};

const handleEliminarIngrediente = async(id) => {
  if(window.confirm('¿Estás seguro de que desear eliminar este ingrediente?')) {
    try {
      const response = await fetch(`http://localhost:8080/ingredient/${id}`, {
        method:'DELETE',
      });
      if(response.ok) {
        await fetchIngredientes();
      }
    } catch (error) {
      console.error('Error al realizar la solicitud:', error);
    }
  }
};
    

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, border:'1px solid #ccc', borderRadius:'8px'}}>
      <Typography variant='h6' align='center' sx={{ color:'grey', backgroundColor:'rgb(129, 199, 132)', padding:1, borderRadius:1, mb:2 }}>Agregar Ingredientes</Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
        <FormControl fullWidth>
          <InputLabel>Tipo de ingrediente</InputLabel>
      <Select 
        label='Tipo de ingrediente'
        value={tipoIngrediente}
        onChange={(e) => setTipoIngrediente(e.target.value)}
        displayEmpty
        >
    
      {tiposIngredientes.map((tipo) => (
          <MenuItem key={tipo.id} value={tipo.id}>
       {tipo.value}</MenuItem>
      ))}
       </Select>
       </FormControl>
      </Grid>

     <Grid item xs={12} md={6}>
      <TextField label='Nombre del ingrediente'
       value={valorIngrediente}
       onChange={(e) => setValorIngrediente(e.target.value)}
       fullWidth
       />
      </Grid>

      <Grid item xs={12} md={6}>
        <FormControl fullWidth>
          <InputLabel>Estado del Ingrediente</InputLabel>
          <Select 
            value={estadoIngrediente}
            onChange={(e) => setEstadoIngrediente(e.target.value)}
            label='Estado del ingrediente'>
              <MenuItem value={1}>Activo</MenuItem>
              <MenuItem value={0}>Inactivo</MenuItem>
            </Select>
        </FormControl>
       </Grid>

      <Grid item xs={12} md={6}>
      <TextField label='Precio del ingrediente'
       value={precioIngrediente}
       onChange={(e) => setPrecioIngrediente(e.target.value)}
       fullWidth/>
       </Grid>

       <Grid item xs={12}>
       <Button 
        variant='contained'
        fullWidth
        sx={{ backgroundColor:'#28a745', 
          '&:hover':{backgroundColor:'#218838'}, 
        mt:2}}
        onClick={handleAgregarIngrediente} >Agregar
       </Button>
      </Grid>
      </Grid>

      <Typography variant='h6' align='center' sx={{color:'grey', backgroundColor:'rgb(129, 199, 132)', padding:1, borderRadius: 1, mt:4}}>Lista de Ingredientes</Typography>

      <TableContainer component={Paper} sx={{ mt:2, maxWidth:'100%', overflowX:'auto', border:'1px solid #ccc'}}>
        <Table sx={{ minWidth: 700 }}>
          <TableHead>
            <TableRow>
            <TableCell style={{ fontWeight:'bold', padding:'10px'}}>Tipo de Ingrediente</TableCell>
              <TableCell style={{ fontWeight:'bold', padding:'10px'}}>Ingrediente</TableCell>
              <TableCell style={{ fontWeight:'bold', padding:'10px'}}>Estado</TableCell>
              <TableCell style={{ fontWeight:'bold', padding:'10px'}}>Precio</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {ingredientes.map((ingrediente) => (
              <TableRow key={ingrediente.id}>
                <TableCell style={{ padding:'10px'}}>{ingrediente.ingredientsType?.value || 'sin tipo'}</TableCell>
                <TableCell style={{ padding:'10px'}}>{ingrediente.value}</TableCell>
                <TableCell style={{ padding:'10px'}}>{ingrediente.status}</TableCell>
                <TableCell style={{ padding:'10px'}}>{ingrediente.price}</TableCell>

                <TableCell sx={{ display:'flex', gap:1, flexWrap:'nowrap'}}>
                  <Button variant='outlined' sx={{ color:'#28a745', borderColor:'#28a745', whiteSpace:'nowrap', '&:hover':{backgroundColor:'#e6f4ea', borderColor:'#218838'},
                   }} onClick={() => handleEditarIngrediente(ingrediente)}>Editar</Button>

                  <Button variant='outlined' sx={{
                    color: '#dc3545',
                    borderColor:'#dc3545',
                    whiteSpace:'nowrap',
                    '&:hover':{
                      backgroundColor:'#f8d7da',
                      borderColor:'#c82333'
                    }
                  }} onClick={() => handleEliminarIngrediente(ingrediente.id)}>Remover</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={openModal} onClose={() => setOpenModal(false)}>
        <DialogTitle>Editar Ingrediente</DialogTitle>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12}>
             <TextField label='Nombre del ingrediente'
              value={valorIngrediente}
              onChange={(e) => setValorIngrediente(e.target.value)} fullWidth />
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Estado del ingrediente</InputLabel>
                <Select
                 value={estadoIngrediente}
                 onChange={(e) => setEstadoIngrediente(e.target.value)}
                 label='Estado del ingrediente'>
                  <MenuItem value={1}>Activo</MenuItem>
                  <MenuItem value={0}>Inactivo</MenuItem>
                 </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12}>
              <TextField label='Precio del Ingrediente'
                value={precioIngrediente}
                onChange={(e) => setPrecioIngrediente(e.target.value)} fullWidth />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenModal(false)} color='primary' sx={{
            border:'2px solid rgb(220, 53, 69)',
            backgroundColor:'transparent',
            color:'rgb(220, 53, 69)',
            '&:hover': { backgroundColor:'#f8d7da'}
          }}>Cancelar</Button>
          <Button onClick={handleActualizarIngrediente}
            color='primary'
            variant='contained' sx={{
              border:'2px solid rgb(40, 167, 69)',
              backgroundColor:'transparent',
              color:'rgb(40,167,69)',
              '&:hover': {backgroundColor:'#d4edda'}
            }}>
              Guardar cambios
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
};

export default CrearIngrediente;