import React from 'react';
import { Typography, Box, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MobileMenu from './MobileMenu';

export default function QuienesSomos() {
  return (
   <Box sx={{ padding:'2rem', backgroundColor:'#F9F9F9', minHeight:'100vh',}}>

      <Typography sx={{
        fontWeight:'bold',
        fontSize:'1.5rem',
        textAlign:'center',
        color:'black',
        marginBottom:'1rem'
      }}>¿Quiénes Somos?</Typography>

      <Typography sx={{
        margin:'0 auto',
        fontWeight:'500',
        fontSize:'1.2rem',
        lineHeight:1.6,
        maxWidth:'800px',
        textAlign:'center',
        marginBottom:'2rem',
      }}>Somos <b>Patagonia Greens</b> . Una empresa dedicada a ofrecer pedidos de ensaladas saludables, proporcionando opciones frescas y equilibradas para quienes buscan una alimentación consciente y nutritiva.</Typography>

<Accordion sx={{
      marginBottom:'1rem',
      borderRadius:'8px',
      overflow:'hidden',
      boxShadow:'0px 4px 10px rgba(0, 0, 0, 0.1)',
    }}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          sx={{
            fontSize:'1rem',
            fontWeight:'bold',
            backgroundColor:'#5BB318',
            color:'white'
          }}>  Quiénes Somos
        </AccordionSummary>

        <AccordionDetails
         sx={{
          fontSize:'1rem',
          color:'#555',
          lineHeight:1.6,
        }}>
          En <b>Patagonia Greens</b>, nos apasiona las ensaladas saludable y deliciosa. Somos un equipo comprometido con ofrecer ensaladas frescas, preparadas con los mejores ingredientes locales y de temporada, cuidadosamente seleccionados para garantizar la mejor calidad en cada bocado.
        </AccordionDetails>
    </Accordion>

    <Accordion 
     sx={{
      marginBottom:'1rem',
      borderRadius:'8px',
      overflow:'hidden',
      boxShadow:'0px 4px 10px rgba(0, 0, 0, 0.1)',
    }}>
    <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
        sx={{
          fontSize:'1rem',
          fontWeight:'bold',
          backgroundColor:'#5BB318',
          color:'white',
        }}>  Términos y condiciones
        </AccordionSummary>

        <AccordionDetails
         sx={{
          fontSize:'1rem',
          color:'#555',
          lineHeight:1.6,
        }}>
          Bienvenido a <b>Patagonia Greens</b>. Al acceder y utilizar nuestro sitio web, aceptas cumplir con los siguientes Términos y Condiciones. Por favor, léelos detenidamente antes de realizar cualquier compra o interactuar con nuestra plataforma.
          <br />
          Al utilizar nuestro sitio web, te comprometes a no:
          <ul>
            <li><b>Utilizarlo con fines fraudulentos</b>.</li>
            <li><b>Intentar obtener acceso no autorizado a nuestro sistema</b>.</li>
            <li><b>Interferir con el funcionamiento del sitio</b>.</li>
          </ul>
        </AccordionDetails>
    </Accordion>

    <Accordion 
     sx={{
      marginBottom:'1rem',
      borderRadius:'8px',
      overflow:'hidden',
      boxShadow:'0px 4px 10px rgba(0, 0, 0, 0.1)',
    }}>
    <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
         sx={{
            fontSize:'1rem',
            fontWeight:'bold',
            backgroundColor:'#5BB318',
            color:'white'
          }}>  Política de privacidad
        </AccordionSummary>

        <AccordionDetails
        sx={{
          fontSize:'1rem',
          color:'#555',
          lineHeight:1.6,
        }}>
          En <b>Patagonia Greens</b>, nos comprometemos a proteger la privacidad de nuestros clientes.
          <br />
          Recopilamos la siguiente información:
          <ul>
            <li>Información de contacto: como nombre, dirección de correo electrónico, número de teléfono.</li>
            <li>Información de pago: datos de la tarjeta de crédito o débito(procesados de manera segura por terceros proveedores de pago).</li>
            <li>Información de uso del sitio: detalles sobre tu interacción con nuestro sitio.</li>
          </ul>
        </AccordionDetails>
    </Accordion>
   </Box>
    
  )
}
