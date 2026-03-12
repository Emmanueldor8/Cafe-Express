import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  Grid,
  Stack,
  Chip,
  Divider,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

import { brown } from "@mui/material/colors";

import {
  getCart,
  removeFromCart,
  clearCart,
  CART_STORAGE_EVENT,
} from "../../view/utils/card";

export const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const updateCart = () => {
      const data = getCart() || [];
      setCart(data);
    };

    updateCart();

    window.addEventListener(CART_STORAGE_EVENT, updateCart);

    return () => {
      window.removeEventListener(CART_STORAGE_EVENT, updateCart);
    };
  }, []);

  const formatCOP = (value) => {
    const price = Number(value) || 0;
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const increaseQuantity = (id) => {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, quantity: (item.quantity || 1) + 1 } : item,
    );
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const decreaseQuantity = (id) => {
    const updated = cart.map((item) => {
      if (item.id === id) {
        const q = item.quantity || 1;
        return { ...item, quantity: q > 1 ? q - 1 : 1 };
      }
      return item;
    });
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  return (
    <Box sx={{ py: 8, backgroundColor: "#f5f1ea", minHeight: "100vh" }}>
      <Container maxWidth="md">
        <Typography
          variant="h4"
          sx={{
            mb: 5,
            fontWeight: "bold",
            color: brown[800],
            textAlign: "center",
          }}
        >
          Carrito de Compras
        </Typography>

        {cart.length === 0 ? (
          <Typography textAlign="center">
            No hay productos en el carrito
          </Typography>
        ) : (
          <>
            <Grid container spacing={4}>
              {cart.map((product) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
                  <Card
                    sx={{
                      borderRadius: 4,
                      boxShadow: 4,
                      overflow: "hidden",
                      transition: "0.3s",
                      backgroundColor: "#fff",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: 8,
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={product.image}
                      alt={product.name}
                      sx={{
                        height: 180,
                        objectFit: "cover",
                      }}
                    />

                    <CardContent
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                      }}
                    >
                      <Chip
                        label="Café"
                        size="small"
                        sx={{
                          width: "fit-content",
                          backgroundColor: "#e8e0d8",
                          color: "#5d4037",
                          fontWeight: 500,
                        }}
                      />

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
                          fontSize: "20px",
                          fontWeight: "bold",
                          color: "#6d4c41",
                        }}
                      >
                        {formatCOP(
                          (product.price || 0) * (product.quantity || 1),
                        )}
                      </Typography>

                      <Divider />

                      <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        justifyContent="center"
                      >
                        <Button
                          variant="outlined"
                          size="small"
                          onClick={() => decreaseQuantity(product.id)}
                        >
                          <RemoveIcon />
                        </Button>

                        <Typography
                          sx={{
                            fontWeight: "bold",
                            fontSize: "16px",
                            minWidth: 20,
                            textAlign: "center",
                          }}
                        >
                          {product.quantity || 1}
                        </Typography>

                        <Button
                          variant="outlined"
                          size="small"
                          onClick={() => increaseQuantity(product.id)}
                        >
                          <AddIcon />
                        </Button>
                      </Stack>

                      <Button
                        variant="outlined"
                        color="error"
                        startIcon={<DeleteIcon />}
                        onClick={() => removeFromCart(product.id)}
                        sx={{
                          borderRadius: 3,
                          textTransform: "none",
                        }}
                      >
                        Eliminar
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Stack alignItems="center">
              <Button
                variant="contained"
                color="error"
                onClick={clearCart}
                sx={{
                  mt: 5,
                  borderRadius: 3,
                  px: 5,
                  fontWeight: "bold",
                  textTransform: "none",
                }}
              >
                Vaciar carrito
              </Button>
            </Stack>
          </>
        )}
      </Container>
    </Box>
  );
};
