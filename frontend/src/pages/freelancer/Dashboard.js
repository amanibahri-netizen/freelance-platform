// src/pages/freelancer/Dashboard.js
import React from "react";
import { Container, Typography, Grid, Paper, Box } from "@mui/material";

export default function Dashboard() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Freelancer Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>Projets en cours</Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>Mes revenus</Paper>
        </Grid>
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>Notifications</Paper>
        </Grid>
      </Grid>
    </Container>
  );
}