import { CircularProgress, Box, Typography, Paper } from "@mui/material";

export default function Loading() {
  return (
    <Box 
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="70vh"
    >
      <Paper elevation={3} sx={{ padding: 4, textAlign: "center" }}>
        <CircularProgress sx={{ mb: 2 }} />
        <Typography variant="subtitle1" color="text.secondary">
          Cargando datos...
        </Typography>
      </Paper>
    </Box>
  );
}
