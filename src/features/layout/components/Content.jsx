import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import GitHubIcon from "@mui/icons-material/GitHub";
import { brown } from "@mui/material/colors";
import { products } from "../../view/utils/catalogo";
import { addToCart } from "../../view/utils/card";

export const Content = () => {
  return (
    <Box sx={{ backgroundColor: "#f5f1ea", minHeight: "100vh" }}>
      <Box
        sx={{
          height: "400px",
          backgroundImage:
            "url(https://images.unsplash.com/photo-1447933601403-0c6688de566e)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.4)",
          }}
        />

        <Typography
          variant="h3"
          sx={{
            position: "relative",
            color: "white",
            fontWeight: "bold",
            textAlign: "center",
          }}
        >
          El Mejor Café, Directo a Tu Hogar ☕
        </Typography>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography
          variant="h4"
          sx={{
            mb: 4,
            fontWeight: "bold",
            color: brown[800],
            textAlign: "center",
          }}
        >
          Productos Destacados
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: 4,
            justifyItems: "center",
          }}
        >
          {products.map((product) => (
            <Card
              key={product.id}
              sx={{
                width: 320,
                height: 420,
                display: "flex",
                flexDirection: "column",
                borderRadius: 4,
                boxShadow: 4,
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: 8,
                },
              }}
            >
              <CardMedia
                component="img"
                image={`${product.image}?auto=format&fit=crop&w=400&q=80`}
                alt={product.name}
                sx={{
                  height: 220,
                  objectFit: "cover",
                }}
              />

              <CardContent
                sx={{
                  flexGrow: 1,
                  textAlign: "center",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "bold",
                    color: brown[900],
                  }}
                >
                  {product.name}
                </Typography>

                <Typography
                  sx={{
                    mt: 1,
                    color: brown[700],
                    fontWeight: 500,
                  }}
                >
                  {product.price}
                </Typography>
              </CardContent>

              <CardActions sx={{ p: 2 }}>
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<ShoppingCartIcon />}
                  onClick={() => addToCart(product)}
                  sx={{
                    backgroundColor: brown[700],
                    borderRadius: 3,
                    textTransform: "none",
                    fontWeight: "bold",
                    "&:hover": {
                      backgroundColor: brown[900],
                    },
                  }}
                >
                  Agregar al carrito
                </Button>
              </CardActions>
            </Card>
          ))}
        </Box>

        <Box
          sx={{
            mt: 8,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Card
            sx={{
              width: 380,
              borderRadius: 4,
              boxShadow: 6,
              textAlign: "center",
              p: 2,
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: 10,
              },
            }}
          >
            <CardContent>
              <GitHubIcon sx={{ fontSize: 50, mb: 1 }} />

              <Typography
                variant="h6"
                sx={{
                  fontWeight: "bold",
                  mb: 1,
                }}
              >
                Ver Repositorio del Proyecto
              </Typography>

              <Typography sx={{ mb: 2 }}>
                Explora el código fuente completo en GitHub
              </Typography>

              <Button
                variant="contained"
                startIcon={<GitHubIcon />}
                href="https://github.com/Emmanueldor8/Cafe-Express"
                target="_blank"
                sx={{
                  backgroundColor: "#24292e",
                  textTransform: "none",
                  fontWeight: "bold",
                  borderRadius: 3,
                  "&:hover": {
                    backgroundColor: "#000",
                  },
                }}
              >
                Ir al repositorio
              </Button>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
};
