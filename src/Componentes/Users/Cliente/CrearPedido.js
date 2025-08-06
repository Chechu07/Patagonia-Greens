import React, { useState, useEffect } from "react";
import { Box, Grid, Button, Card, CardContent, Modal } from "@mui/material";
import PasosPedido from "./PasosPedido";
import VerPedidoClient from "./VerPedidoClient";
import ResumenPedidos from "./ResumenPedidos";
import FinalizarPedido from "./FinalizarPedido";

const CrearPedido = () => {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [tipoEnsalada, setTipoEnsalada] = useState("");
  const [resumenModalOpen, setResumenModalOpen] = useState(false);
  const [finalizarModalOpen, setFinalizarModalOpen] =useState(false);
  const [pedidos, setPedidos] = useState([]);
  const [pedido, setPedido] = useState({
    tipoEnsalada: "",
    hojasSeleccionadas: [],
    ingredientesSeleccionados: [],
    proteinasSeleccionadas: [],
    aderezosSeleccionados: [], })
  const [ingredientes, setIngredientes] = useState([]);
  const [ingredienteTypes, setIngredienteTypes]= useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const fetchData = async () => {
        setLoading(true);
        try {
            const [ingredientesResponse, ingredienteTypesResponse] = await Promise.all([
                fetch("http://localhost:8080/ingredients"),
                fetch("http://localhost:8080/ingredientstype"),
            ]);

            if (!ingredientesResponse.ok || !ingredienteTypesResponse.ok) {
                throw new Error("Error al obtener datos");
            }

            const ingredientesData = await ingredientesResponse.json();
            const ingredienteTypesData = await ingredienteTypesResponse.json();

            setIngredientes(ingredientesData);
            setIngredienteTypes(ingredienteTypesData);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    fetchData();
}, []);
 
  const handleAbrirBasica = () => {
    setTipoEnsalada('Básica');
    localStorage.setItem("tipoEnsalada", 'Básica');
    setModalAbierto(true);
  };

  const handleAbrirProteina = () => {
    setTipoEnsalada('Con Proteína');
    localStorage.setItem("tipoEnsalada", 'Con Proteína');
    setModalAbierto(true);
  };

  const handleCerrarModal = () => {
    setModalAbierto(false);
    setTipoEnsalada("");
  };

  const abrirResumenModal = () => setResumenModalOpen(true);
  const cerrarResumenModal = () => setResumenModalOpen(false);

  const abrirFinalizarModal = () => setFinalizarModalOpen(true); 
  const cerrarFinalizarModal = () => setFinalizarModalOpen(false); 

  const actualizarSeleccion = (hojas, ingredientes, proteinas, aderezos) => {
    setPedido({
    ...pedido,
    hojasSeleccionadas:hojas,
    ingredientesSeleccionados:ingredientes,
    proteinasSeleccionadas:proteinas,
    aderezosSeleccionados:aderezos,
  });
};

const agregarPedido = () => {
  setPedidos([...pedidos, pedido]);
  console.log("Pedidos en CrearPedido:", pedidos);
  setPedido({
    tipoEnsalada: "",
    hojasSeleccionadas: [],
    ingredientesSeleccionados: [],
    proteinasSeleccionadas: [],
    aderezosSeleccionados: [],
  })
  handleCerrarModal();
}

if (loading) {
  return <p>Cargando ingredientes...</p>;
}
if (error) {
  return <p>Error: {error}</p>;
}
console.log("FinalizarModalOpen:", finalizarModalOpen);
  return (
    <Box>
      <Grid container spacing={2} sx={{ marginTop: "20px", alignItems: "stretch" }}>
        <Grid item xs={12} sm={6}>
          <Card style={{ 
            margin:'20px',
            marginBottom:'20px',
            backgroundImage:'url(https://i.pinimg.com/736x/c2/0c/4c/c20c4cd1d0448595bac165af15124935.jpg)',
            backgroundSize:'cover',
            backgroundPosition:'center',
            height:'250px',
            color:'white',
            fontWeight:'bold' }}>
            
            <CardContent
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                gap: 2,
              }}
            >
         

            <Button
              variant="contained"
              onClick={handleAbrirBasica}
              sx={{
                backgroundColor: "#258d19",
                color: "white",
                  "&:hover": { backgroundColor: "#4ea93b" },
                }}>
                Ensalada Básica
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Card style={{ 
            margin:'20px',
            marginBottom:'20px',
            backgroundImage:'url(https://i.pinimg.com/736x/93/38/44/933844621ef44ad2e838598252f42eba.jpg)',
            backgroundSize:'cover',
            height:'250px',
            fontWeight:'bold',
            color:'white' }}>
            
            <CardContent
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                gap:2,
              }}
            >
          

              <Button
                variant="contained"
                onClick={handleAbrirProteina}
                sx={{
                  backgroundColor: "#258d19",
                  color: "white",
                  "&:hover": { backgroundColor: "#4ea93b" },
                }}
              >
                Ensalada con Proteína
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

    <Grid container spacing={2} sx={{ marginTop:'20px',alignItems:'stretch'}}>
      <Grid item xs={12} sm={12}>
        <Card 
         style={{
            margin: '20px',
            marginBottom: '20px',
            backgroundImage: 'url(https://i.pinimg.com/736x/cc/1f/4e/cc1f4edbbea346ac73592de2047531f4.jpg)',
            backgroundSize: 'cover',
            height: '250px',
            fontWeight: 'bold',
            color: 'white' }}>
      <CardContent sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100%",
                    gap: 2,
      }}>
          <Button
        onClick={abrirResumenModal}
        style={{
          backgroundColor: "#258D19", 
          color: "#FFFFFF", 
          padding: "6px 16px", 
          border: "none", 
          borderRadius: "5px", 
          fontSize: "16px",
          cursor: "pointer",       
        }}> Detalle del pedido </Button>
      </CardContent>
        </Card>
      </Grid>
    </Grid>
    
     
      <ResumenPedidos
        open={resumenModalOpen}
        onClose={cerrarResumenModal} 
        pedidos={pedidos}
        ingredientes={ingredientes} />

      <VerPedidoClient />

      <Modal
        open={modalAbierto}
        onClose={handleCerrarModal}
        sx={{display: "flex",alignItems: "center",justifyContent: "center", }}>
          <PasosPedido 
            tipoEnsalada={tipoEnsalada} 
            open={modalAbierto} 
            onClose={handleCerrarModal}
            pedido ={pedido}
            actualizarSeleccion={actualizarSeleccion} 
            abrirFinalizarModal={abrirFinalizarModal}
            setPedido={setPedido}
            ingredientes= {ingredientes}
            agregarPedido= {agregarPedido}/>
      </Modal>

     
      <Modal 
        open={finalizarModalOpen}
        onClose={cerrarFinalizarModal}
        sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>

        <FinalizarPedido
    open={finalizarModalOpen}
    onClose={cerrarFinalizarModal}
    pedidos={pedidos}
    onClosePadre={handleCerrarModal}
     ingredientes={ingredientes} />
      </Modal>
    </Box>
  );
};
export default CrearPedido;