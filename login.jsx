import { useState } from 'react';
import { Alert, Snackbar, TextField, Button, Box } from '@mui/material';

const Login = () => {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [alert, setAlert] = useState({
    open: false,
    message: '',
    severity: 'info', // 'success', 'error', 'warning', 'info'
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!usuario || !password) {
      setAlert({
        open: true,
        message: 'Por favor, completa todos los campos',
        severity: 'warning',
      });
      return;
    }

    console.log('Usuario:', usuario);
    console.log('Contraseña:', password);

    setAlert({
      open: true,
      message: 'Inicio de sesión exitoso ✅',
      severity: 'success',
    });

    setUsuario('');
    setPassword('');
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ width: 300, mx: 'auto', mt: 5 }}>
      <TextField
        label="Usuario"
        fullWidth
        margin="normal"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
      />
      <TextField
        label="Contraseña"
        type="password"
        fullWidth
        margin="normal"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
        Iniciar Sesión
      </Button>

      <Snackbar
        open={alert.open}
        autoHideDuration={3000}
        onClose={() => setAlert({ ...alert, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity={alert.severity} variant="filled" onClose={() => setAlert({ ...alert, open: false })}>
          {alert.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Login;
