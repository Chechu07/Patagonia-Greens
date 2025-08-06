import React, { useState } from "react";
import UsuariosServiceInstance from "../../Servicios/UsuariosService";
import { Box, TextField, Button, InputAdornment, Typography} from "@mui/material";
import logoRegister from '../../assets/logo.png';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import MarkEmailReadOutlinedIcon from '@mui/icons-material/MarkEmailReadOutlined';
import PhoneAndroidOutlinedIcon from '@mui/icons-material/PhoneAndroidOutlined';
import HttpsOutlinedIcon from '@mui/icons-material/HttpsOutlined';
import CheckOutlinedIcon from '@mui/icons-material/CheckOutlined';
import Link from "@mui/material/Link";
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';



function Registro(){
    const [role, setRole] = useState('');
    const [usuario,setUsuario] = useState('');
    const [apellido, setApellido] = useState('')
    const [password,setPassword] = useState('');
    const [email,setEmail] = useState('');
    const [numero,setNumero] = useState('');
    const [confirmarContraseña, setconfirmarContraseña] = useState('')
    
    const [roleAlert, setRoleAlert] = useState(false);
    const [userNameAlert, setUserNameAlert] = useState(false);
    const [userlastNameAlert, setUserLastNameAlert] = useState(false);
    const [emailAlert, setEmailAlert] = useState(false);
    const [phoneAlert, setPhoneAlert] = useState(false);
    const [passwordAlert, setPasswordAlert] = useState(false);
    const [confirmPasswordAlert, setConfirmAlertPassword] = useState(false) 

    const [roleFoco, setRoleFoco] = useState(false);
    const [usuarioFoco, setUsuarioFoco] = useState(false);
    const [apellidoFoco, setApellidoFoco] = useState(false);
    const [emailFoco, setEmailFoco] = useState(false);
    const [numeroFoco, setNumeroFoco] = useState(false);
    const [passwordFoco, setPasswordFoco] = useState(false);
    const [confirmarContraseñaFoco, setConfirmarContraseñaFoco] = useState(false);
   
    
    const enviar = async(user) => {
        const emptyRole = role.trim() === '';
        const emptyName = usuario.trim() === '';
        const emptyLastName = apellido.trim() === '';
        const emptyEmail = email.trim() === '';
        const emptyPhone = numero.trim() === '';
        const emptyPassword = password.trim() === '';
        const emptyConfirmPassword = confirmarContraseña.trim() === ''

        setRoleAlert(emptyRole);
        setUserNameAlert(emptyName);
        setUserLastNameAlert(emptyLastName);
        setEmailAlert(emptyEmail);
        setPhoneAlert(emptyPhone);
        setPasswordAlert(emptyPassword);
        setConfirmAlertPassword(emptyConfirmPassword);

        if (emptyRole || emptyName || emptyLastName || emptyEmail || emptyPhone || emptyPassword ||emptyConfirmPassword) {
            return;
        }

       try{ 
        const response = await UsuariosServiceInstance.crearUsuario(user);

        if(response){
            localStorage.setItem('userRole', user.role);
            alert("Usuario registrado correctamente") 
        }
        } catch (error) {
            alert('Error al registrar el usuario: ' + error.message)
        }
    };


    return(
        <Box sx={{
            display:'flex',
            flexDirection:'column',
            alignItems:'center',
            justifyContent:'center',
            textAlign:'center',
            margin:'30px auto',
            padding:'20px',
            backgroundColor:'#F2F3F4',
            borderRadius:'10px',
            maxWidth:'400px',
            boxShadow:3
        }}>
        <img src={logoRegister} alt="logo-register"
            style={{
                width:'200px',
                marginBottom:'20px'
            }} />
        
        <Typography sx={{
            marginBottom:'20px',
            fontWeight:'bold',
            fontSize:'1.2rem'
           }}>Regístrate</Typography> 
        
        <TextField 
          id="outlined-role" 
          label='Role(cliente o admin)'
          variant="outlined"
           sx={{
            width:'100%',
            marginBottom:'16px',
           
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
           value={role} 
           onChange={e => {
            setRole(e.target.value);
            setRoleAlert(false);
        }}
           InputProps={{
            startAdornment:(
                <InputAdornment position='start'>
                    <PersonOutlinedIcon/>
                </InputAdornment>
            )
           }} 
           InputLabelProps={{ style: { color: roleFoco ? 'black' : 'gray' } }}
                onFocus={() => setRoleFoco(true)}
                onBlur={() => setRoleFoco(false)}
           />
           {roleAlert && (
            <Alert severity="warning">
             <AlertTitle>Este campo es obligatorio</AlertTitle>
            </Alert>
         )}  
        
        <TextField 
          id="outlined-nombre" 
          label='Nombre'
          variant="outlined"
           sx={{
            width:'100%',
            marginBottom:'16px',
            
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
           value={usuario} 
           onChange={e => {
            setUsuario(e.target.value);
            setUserNameAlert(false);
        }}
           InputProps={{
            startAdornment:(
                <InputAdornment position='start'>
                    <PersonOutlinedIcon/>
                </InputAdornment>
            )
           }} 
           InputLabelProps={{ style: { color: usuarioFoco ? 'black' : 'gray' } }}
           onFocus={() => setUsuarioFoco(true)}
           onBlur={() => setUsuarioFoco(false)}
           />
           {userNameAlert && (
            <Alert severity="warning">
             <AlertTitle>Este campo es obligatorio</AlertTitle>
            </Alert>
         )}    
           
        <TextField id="outlined-basic" label='Apellido'
           variant="outlined"
           sx={{
            width:'100%',
            marginBottom:'16px',
          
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
            
            },
           }} value={apellido} onChange={e => { 
            setApellido(e.target.value);
            setUserLastNameAlert(false);}}
           InputProps={{
            startAdornment:(
                <InputAdornment position="start">
                  <PersonOutlinedIcon />
                </InputAdornment>
            )
           }}
           InputLabelProps={{ style: { color: apellidoFoco ? 'black' : 'gray' } }}
           onFocus={() => setApellidoFoco(true)}
           onBlur={() => setApellidoFoco(false)}
              />
           {userlastNameAlert && (
            <Alert severity="warning">
            <AlertTitle>Este campo es obligatorio</AlertTitle>
           </Alert>
           )}
           
        <TextField id="outlined-basic" label="Email"
          variant="outlined" 
          sx={{
            width:'100%',
            marginBottom:'16px',
          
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
            
            },
          }}
          value={email} onChange={e=> {
            setEmail(e.target.value)
            setEmailAlert(false);}}
          InputProps={{
            startAdornment:(
                <InputAdornment position="start">
                 <MarkEmailReadOutlinedIcon />
                </InputAdornment>
            )
          }}
          InputLabelProps={{ style: { color: emailFoco ? 'black' : 'gray' } }}
          onFocus={() => setEmailFoco(true)}
          onBlur={() => setEmailFoco(false)}
        />
        {emailAlert && (
            <Alert severity="warning">
             <AlertTitle>Este campo es obligatorio</AlertTitle>
            </Alert>
        )}
        
           
        <TextField id="oulined-basic" label="Tu celular"
           variant="outlined"
           sx={{
            width:'100%',
            marginBottom:'16px',
           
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
            
            },
           }} 
           value={numero} onChange={e => {
            setNumero(e.target.value)
            setPhoneAlert(false);}}
           InputProps={{
            startAdornment:(
                <InputAdornment position="start">
                 <PhoneAndroidOutlinedIcon />
                </InputAdornment>
            )
           }}
           InputLabelProps={{ style: { color: numeroFoco ? 'black' : 'gray' } }}
           onFocus={() => setNumeroFoco(true)}
           onBlur={() => setNumeroFoco(false)}
           />
           {phoneAlert && (
            <Alert severity="warning">
                <AlertTitle>Este campo es obligatorio</AlertTitle>
            </Alert>
           )}
              
        <TextField id="outlined-basic" label="Contraseña" variant="outlined"
        sx ={{
            width:'100%',
            marginBottom:'16px',
            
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
            
            },
        }} 
        value={password} onChange={e=> {
            setPassword(e.target.value)
            setPasswordAlert(false);}}
        InputProps={{
            startAdornment:(
                <InputAdornment  position="start">
                 <HttpsOutlinedIcon />
                </InputAdornment>
            )
        }}
        InputLabelProps={{ style: { color: passwordFoco ? 'black' : 'gray' } }}
        onFocus={() => setPasswordFoco(true)}
        onBlur={() => setPasswordFoco(false)}
         />  
        {passwordAlert && (
            <Alert severity="warning">
             <AlertTitle>Este campo es obligarotio</AlertTitle>
            </Alert>
        )}
            
        <TextField id="outlined-basic" label="Confirmar contraseña" variant="outlined"
        sx={{
            width:'100%',
            marginBottom:'16px',
           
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
            },
        }} 
        value={confirmarContraseña} onChange={e=> {  
            setconfirmarContraseña(e.target.value)
            setConfirmAlertPassword(false);
        }}
        InputProps={{
            startAdornment:(
                <InputAdornment  position="start">
                 <CheckOutlinedIcon />
                </InputAdornment>
            )
        }}
        InputLabelProps={{ style: { color: confirmarContraseñaFoco ? 'black' : 'gray' } }}
        onFocus={() => setConfirmarContraseñaFoco(true)}
        onBlur={() => setConfirmarContraseñaFoco(false)}
        />
        {confirmPasswordAlert && (
            <Alert severity="warning">
                <AlertTitle>Este campo es obligatorio</AlertTitle>
            </Alert>
        )}
         
        <Button variant="contained"
          
            onClick={() => enviar({
                role,
                username:usuario,
                lastName:apellido,
                email:email,
                phoneNumber:numero,
                password:password,
                confirmPassword:confirmarContraseña,
            })}
            sx={{marginBottom:'20px',
                backgroundColor:'rgb(143, 209, 79)',
                color:'white',
                fontWeight:'bold',
                '&:hover':{
                    backgroundColor:'rgb(130, 205, 71)'
                }}}>Registrarse</Button>
            

        <Box sx={{
            display:'flex',
            margin:'10px'
        }}>
            <Typography
            sx={{
                fontSize:'15px',
                marginRight:'5px',
                color:'grey'
            }}>¿Ya tenés una cuenta?</Typography>
            <Link href="/login" underline="hover"
            sx={{
               fontSize:'14px',
                color:'#0D47A1'
            }}>
              {'Ingresa acá'}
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
export default Registro;