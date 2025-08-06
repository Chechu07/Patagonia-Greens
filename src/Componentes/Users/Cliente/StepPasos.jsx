import React, { useState } from "react";
import { Stepper, Step, StepLabel, Button, Box} from '@mui/material';

const StepPasos = ({tipoEnsalada}) => { 
const [activeStep, setActiveStep] = useState(0);

const pasos=[
      { label:'Hojas', required:true, type:'tipoIngrediente' },
      { label:'Ingredientes', required:true, type:'ingredientes'},
      ...(tipoEnsalada === 'Con Proteína' ? [{ label:'Proteínas', type:'proteínas'}] : []),
      { label:'Aderezos', type:'aderezos'},
      { label: 'Finalizar', type:'finalizar'},
    ];

const siguientePaso = () => {
     setActiveStep((prevStep) => prevStep + 1);
        };
      
const pasoAnterior = () => {
    setActiveStep((prevStep) => ( prevStep > 0 ? prevStep - 1 : 0));
  };
      

return( 
<> 
<Stepper activeStep={activeStep} alternativeLabel>
        {pasos.map((paso, index) => (
          <Step key={index}>
            <StepLabel sx={{ 
              '& .MuiStepIcon-root':{
                color: 'rgb(143, 209,79) !important',
              },
              '&.MuiStepIcon-active':{
                color:'rgb(143, 209, 79) !important',
              },
              '&.MuiStepIcon-completed':{
                color:'green !important'
              },
          }}>{paso.label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box sx={{ marginTop:2 }}>
        {activeStep > 0 && (
          <Button variant="outlined" onClick={pasoAnterior}sx={{ fontWeight:'bold', border:'2px solid #8FD14F', color:'black'}}>Anterior</Button>
        )}
        {activeStep < pasos.length - 1 && (
          <Button variant="contained"
            onClick={siguientePaso}
            sx={{fontWeight:'bold', marginLeft:2, border:' 2px solid #EAE509', color:'black', backgroundColor:'white'}}>
              Siguiente
          </Button>
        )}
      </Box> 
    </>
)
}

export default StepPasos;