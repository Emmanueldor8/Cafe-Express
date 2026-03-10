import React, { useState } from "react";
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
import DeleteIcon from "@mui/icons-material/Delete";
import { brown } from "@mui/material/colors";

import { getFavoriteIds, toggleFavoriteId } from "../../view/utils/favorites";
import { products } from "../../view/utils/catalogo";
import { addToCart } from "../../view/utils/card";

export const Favorites = () => {
  const [favoriteIds, setFavoriteIds] = useState(getFavoriteIds());

  const favoriteProducts = products.filter((p) => favoriteIds.includes(p.id));

  const removeFavorite = (id) => {
    toggleFavoriteId(id);
    setFavoriteIds(getFavoriteIds());
  };

  return (
    <Box sx={{ py: 8, backgroundColor: "#f5f1ea", minHeight: "100vh" }}>
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          sx={{
            mb: 5,
            textAlign: "center",
            fontWeight: "bold",
            color: brown[800],
          }}
        >
          Mis Favoritos ❤️
        </Typography>

        {favoriteProducts.length === 0 ? (
          <Typography textAlign="center">
            No tienes productos favoritos aún
          </Typography>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2,1fr)",
                md: "repeat(3,1fr)",
              },
              gap: 4,
            }}
          >
            {favoriteProducts.map((product) => (
              <Card
                key={product.id}
                sx={{
                  borderRadius: 4,
                  boxShadow: 4,
                  transition: "0.3s",
                  display: "flex",
                  flexDirection: "column",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: 8,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  image={product.image}
                  alt={product.name}
                  sx={{
                    height: 220,
                    objectFit: "cover",
                  }}
                />

                <CardContent sx={{ flexGrow: 1, textAlign: "center" }}>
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

                <CardActions
                  sx={{
                    p: 2,
                    display: "flex",
                    gap: 1,
                  }}
                >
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
                    Al carrito
                  </Button>

                  <Button
                    variant="outlined"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => removeFavorite(product.id)}
                    sx={{
                      borderRadius: 3,
                      textTransform: "none",
                      fontWeight: "bold",
                    }}
                  >
                    Quitar
                  </Button>
                </CardActions>
              </Card>
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
};
