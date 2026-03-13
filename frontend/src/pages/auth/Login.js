import React from "react";
import { Container, TextField, Button, Typography, Box } from "@mui/material";

export default function Login() {

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");


  const handleLogin = () => {
    console.log("Attempting login with email:", email, "and password:", password);
  }


  return (
    <Container maxWidth="sm">
      <Box mt={8} textAlign="center">
        <Typography variant="h4" gutterBottom>
          Login
        </Typography>

        <TextField fullWidth label="Email" margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField fullWidth label="Password" type="password" margin="normal" value={password} onChange={(e) => setPassword(e.target.value)} />

        <Button variant="contained" color="primary" fullWidth sx={{ mt: 2 }} onClick={handleLogin}>
          Se connecter
        </Button>
      </Box>
    </Container>
  );
}