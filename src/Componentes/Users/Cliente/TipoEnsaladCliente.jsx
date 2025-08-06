import { FormControlLabel, Typography, Box, Radio, RadioGroup } from '@mui/material';
import React, { useEffect, useState } from 'react'

function TipoEnsaladCliente({selectedSaladType, setSelectedSaladType}) {
   const [saladTypes, setSaladTypes] = useState([]);

   useEffect(() => {
    const fetchSaladTypes = async() => {
      const response = await fetch('http://localhost:8080/salads');
      const data = await response.json();
      setSaladTypes(data);
    };
    fetchSaladTypes();
   }, [])
  return (
    <Box>
        <Typography>Elija su tipo de ensalada</Typography>
        <RadioGroup 
          value={selectedSaladType}
          onChange={(e) => setSelectedSaladType(e.target.value)}>
        {saladTypes.map((saladType) => (
           <FormControlLabel
           key={saladType.id}
           value={saladType.id}
           control={<Radio />}
           label={saladType.name} />
        ))}
        </RadioGroup>
    </Box>
  )
}

export default TipoEnsaladCliente;

