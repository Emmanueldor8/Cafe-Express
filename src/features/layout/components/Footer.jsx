import React from "react";
import { Box, Container, Typography, Link, Divider } from "@mui/material";

export const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        mt: 8,
        py: 6,
        backgroundColor: "#1e1e1e",
        color: "#fff",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3,1fr)",
            },
            gap: 4,
          }}
        >
          <Box>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Mi Aplicación
            </Typography>
            <Typography variant="body2">
              Coffee Express es tu tienda en línea de café premium, donde
              encontrarás los mejores granos seleccionados y bebidas especiales
              para disfrutar el auténtico sabor del café desde la comodidad de
              tu hogar.
            </Typography>
          </Box>
          <Box>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Enlaces
            </Typography>

            <Box display="flex" flexDirection="column" gap={1}>
              <Link href="#" underline="hover" color="inherit">
                Contacto
              </Link>

              <Link href="#" underline="hover" color="inherit">
                Redes Sociales
              </Link>

              <Link href="#" underline="hover" color="inherit">
                Política de Privacidad
              </Link>

              <Link href="#" underline="hover" color="inherit">
                Términos de Servicio
              </Link>

              <Link href="#" underline="hover" color="inherit">
                Ayuda
              </Link>
            </Box>
          </Box>

          <Box>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Contacto
            </Typography>

            <Typography variant="body2">correo@empresa.com</Typography>

            <Typography variant="body2">+57 300 000 0000</Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 4, backgroundColor: "#444" }} />

        <Typography variant="body2" align="center" sx={{ opacity: 0.7 }}>
          © {new Date().getFullYear()} Mi Aplicación. Todos los derechos
          reservados.
        </Typography>
      </Container>
    </Box>
  );
};
