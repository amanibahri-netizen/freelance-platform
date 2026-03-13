// src/pages/pme/Dashboard.js
import React from "react";
import { Container, Typography, Grid, Paper } from "@mui/material";

export default function PMEDashboard() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        PME Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>Mes Freelancers</Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>Mes Projets</Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>Statistiques</Paper>
        </Grid>
      </Grid>
    </Container>
  );
}