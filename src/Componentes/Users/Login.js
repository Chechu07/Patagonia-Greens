import React, { useState,useContext } from "react";
import UsuariosServiceInstance from "../../Servicios/UsuariosService";
import { LoginContext } from "../../Contexto/LoginContext";
import { TextField, Button, Box, Typography, InputAdornment } from '@mui/material';
import { AccountCircle, Lock} from '@mui/icons-material';
import LoginImage from '../../assets/logo.png';
import Link from "@mui/material/Link";
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loginMessage, setLoginMessage] = useState("");
    const [showUserNameAlert, setShowUserNameAlert] = useState(false);
    const [showPasswordAlert, setShowPasswordAlert] = useState(false)
    const [foco, setFoco] = useState(false);

    const { setRole } = useContext(LoginContext);

    // const { login } = useContext(LoginContext);
    

    const logins = async (usuarioLogin) => {
        const isUsernameEmpty = username.trim() === '';
        const isPasswordEmpty = password.trim() === '';

        if(isUsernameEmpty || isPasswordEmpty) {
            setShowUserNameAlert(isUsernameEmpty);
            setShowPasswordAlert(isPasswordEmpty);
            return;
        }
        try {
            const response = await UsuariosServiceInstance.login(usuarioLogin);
            // login(response);
            const role = response.role;
            
            if (role === "admin") {
                localStorage.setItem('userRole', role);
                window.location.href = '/paneldeadministracion' 
            }if(role==="cliente"){
                 localStorage.setItem('userRole', role);
                window.location.href = '/CrearPedido' 
        }} catch (error) {
            console.error("Error durante el inicio de sesión:", error);
            setLoginMessage("Ocurrió un error, por favor intenta nuevamente");
        }
    };

    return (
        <Box sx={{
            display:'flex',
            flexDirection:'column',
            alignItems:'center',
            justifyContent:'center',
            textAlign:'center',
            margin:'50px auto',
            padding:'20px',
            backgroundColor:'#F2F3F4',
            borderRadius:'10px',
            maxWidth:'400px',
            boxShadow:3
        }}>
            <img src={LoginImage} alt="logo-patagonia-greens"
            style={{
                width:'200px',
                marginBottom:'20px'
            }} />
        
           <Typography sx={{
            marginBottom:'20px',
            fontWeight:'bold',
            fontSize:'1.2rem'
           }}>Acceso a tu cuenta</Typography> 
           
            <TextField id="outlined-basic" label="Nombre" variant="outlined"
             sx={{
              marginBottom:'16px',
              width:'100%',
              '& .MuiOutlinedInput-root': {
                '& fieldset':{
                    borderColor:'rgb(143, 209, 79)',
                },
                '&:hover fielset':{
                    borderColor:'rgb(143, 209, 79)',
                },
                '&.Mui-focused fieldset':{
                    borderColor:'rgb(143, 209, 79)'
                }
            }
        }}
         value={username}
            onChange={e => {
                setUsername(e.target.value);
                setShowUserNameAlert(false);
            }}
            InputProps = {{
                startAdornment:(
                  <InputAdornment position="start">
                    <AccountCircle />
                   </InputAdornment>
                ),  
            }}
            InputLabelProps = {{
                style:{
                    color:foco ? 'black' : 'gray',
                },
            }}
            onFocus={() => setFoco(true)}
            onBlur={() => setFoco(false)}
             />
        {showUserNameAlert && (
        <Alert severity="warning">
            <AlertTitle>Este campo es obligatorio</AlertTitle>
        </Alert>
             )}
           
        <TextField id='outlined-basic' label='Contraseña'
           variant="outlined"
           sx={{
               marginBottom:'16px',
               width:'100%',
               
              '& .MuiOutlinedInput-root': {
                    '& fieldset': {
                        borderColor: 'rgb(143, 209, 79)',
                    },
                    '&:hover fieldset': {
                        borderColor: 'rgb(143, 209, 79)',
                        },
                    '&.Mui-focused fieldset': {
                        borderColor: 'rgb(143, 209, 79)',
                        },
                    
                    } 
           }}
           type="password"
           value={password}
           onChange={e => {
              setPassword(e.target.value)
              setShowPasswordAlert(false);}}
           InputProps = {{
            startAdornment: (
                <InputAdornment position="start">
                    <Lock />
                </InputAdornment>
            )
           }} 
           InputLabelProps = {{
            style:{
                color:foco ? 'black' : 'gray',
            },
        }}
        onFocus={() => setFoco(true)}
        onBlur={() => setFoco(false)}
        />
             {showPasswordAlert && (
                <Alert severity="warning">
                 <AlertTitle>Este campo es obligatorio</AlertTitle>
                </Alert>
             )}
           
           <Box sx={{marginLeft:'55%'}}>
            <Link href='/recuperar-contrasena' underline="hover" sx={{
                margin:'10px',
                fontSize:'14px',
                color:'#0D47A1'
            }}>¿Perdiste tu contraseña?</Link>
           </Box>
           
           <Button variant="contained"
           sx={{
            marginBottom:'20px',
            backgroundColor:'rgb(143, 209, 79)',
            color:'white',
            fontWeight:'bold',
            '&:hover':{
                backgroundColor:'rgb(130, 205, 71)'
            }
           }}
           onClick={() => logins({ username, password })}
           >Ingresar</Button>
           <Typography>{loginMessage}</Typography>

           <Box sx={{
            display:'flex',
           }}>
            <Typography sx={{
              fontSize:'15px',
              marginRight:'5px',
              color:'grey'
            }}>No estás registrado?</Typography>
            <Link href="/registro" underline="hover"
            sx={{
               fontSize:'14px',
                color:'#0D47A1'
            }}>
              {'Registrate acá'}
            </Link>
           </Box>

           <Link href="/home" underline="hover"
            sx={{
               fontSize:'14px',
               margin:'10px',
               color:'#0D47A1'
            }}>
              {'Volver'}
            </Link>
        </Box>
    );
}
export default Login;