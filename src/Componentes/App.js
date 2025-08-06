import { BrowserRouter, Route, Routes, Navigate} from "react-router-dom";
import Registro from "./Users/Registro";
import Login from "./Users/Login";
import TipoDeIngrediente from "./Users/Admin/TipoDeIngrediente";
import CrearIngrediente from "./Users/Admin/CrearIngrediente";
import VerPedidos from "./Users/Admin/VerPedido";
import MenuAdmin from "./Users/Admin/MenuAdmin";
import MenuLogin from "./Users/MenuLogin";
import MenuCliente from "./Users/Cliente/MenuCliente";
import CrearPedido from "./Users/Cliente/CrearPedido"
import VerPedidosCliente from "./Users/Cliente/VerPedidosCliente"
import { useEffect, useState } from "react";
import { LoginProvider } from '../Contexto/LoginContext';
import Home from './Users/Home';
import DondeEstamos from "./Users/DondeEstamos";
import QuienesSomos from "./Users/QuienesSomos";
import Footer from './Users/Footer'
import TipoEnsaladCliente from "./Users/Cliente/TipoEnsaladCliente";
import PasosPedido from "./Users/Cliente/PasosPedido";
import StepPasos from "./Users/Cliente/StepPasos";
import VerPedidoClient from "./Users/Cliente/VerPedidoClient";
import PanelDeAdministracion from "./Users/Admin/PanelDeAdministracion";
import MobileMenu from "./Users/MobileMenu";





function App() {
  const [role,setRole]= useState(localStorage.getItem("userRole") || null);

  useEffect (()=>{
    // const storageRole = localStorage.getItem('userRole');
    // setRole(storageRole);
    console.log('Rol almacenado:', role)
  },[role])

  const setAppRole = (newRole) => {
    setRole(newRole);
    if (newRole) {
        localStorage.setItem("userRole", newRole);
    } else {
        localStorage.removeItem("userRole");
    }
};

  return (
  <LoginProvider value={{ role, setRole: setAppRole}}>  
    <BrowserRouter>
    <MobileMenu />

    <Routes>
      <Route path="/home" element={<Home />} />
      <Route path="/dondeestamos" element={<DondeEstamos />} />
      <Route path="/quienessomos" element={<QuienesSomos />} />
      {/* <Route path="/"  */}
        {/* //element={role === 'admin' ?  */}
        {/* // <Navigate to="/paneldeadministracion" /> : role === 'cliente' ? 
        // <Navigate to='/tipoensaladcliente' /> : <Navigate to='/home' />} />
       */}
      { role === "admin" && (
      <>
        <Route path="/paneldeadministracion" element={<PanelDeAdministracion />} />
        <Route path="/tipodeingrediente" element={<TipoDeIngrediente />}/>
        <Route path="/crearingrediente" element={<CrearIngrediente/>} />
        <Route path="/verpedidos" element={<VerPedidos/>} />
      </>
      )} 
      {role === 'cliente' && (
        <>
        <Route path="/tipoensaladcliente" element={<TipoEnsaladCliente />} />
         <Route path="/CrearPedido" element={<CrearPedido />} />
         <Route path="/PasosPedido" element={<PasosPedido />}/>
         <Route path="/VerPedidoClient" element={<VerPedidoClient />}/>
         <Route path="/VerPedidos" element={<VerPedidosCliente />} />
        </>
      )}  
      
      {!role && (
        <>
        <Route path="/login" element={<Login/>} />
        <Route path="/registro" element={<Registro/>} />
        </>
      )} 

    </Routes>

    {/* {role === 'admin' && <PanelDeAdministracion />} */}
    {/* {role === 'cliente' && <MenuCliente/>}
    {!role &&   <MenuLogin/> } */}
    <Footer />
    </BrowserRouter>
  </LoginProvider>   
  );
}    
export default App;