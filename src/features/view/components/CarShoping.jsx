import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
} from "@mui/material";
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
      setCart(getCart());
    };

    updateCart(); // CARGA INICIAL

    window.addEventListener(CART_STORAGE_EVENT, updateCart);

    return () => {
      window.removeEventListener(CART_STORAGE_EVENT, updateCart);
    };
  }, []);

  return (
    <Box sx={{ py: 8 }}>
      <Container>
        <Typography variant="h4" mb={4}>
          Carrito de Compras 🛒
        </Typography>

        {cart.length === 0 ? (
          <Typography>No hay productos en el carrito</Typography>
        ) : (
          <>
            {cart.map((product) => (
              <Card key={product.id} sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="h6">{product.name}</Typography>
                  <Typography>${product.price}</Typography>

                  <Button
                    color="error"
                    onClick={() => removeFromCart(product.id)}
                  >
                    Eliminar
                  </Button>
                </CardContent>
              </Card>
            ))}

            <Button
              variant="contained"
              color="error"
              onClick={clearCart}
              sx={{ mt: 3 }}
            >
              Vaciar carrito
            </Button>
          </>
        )}
      </Container>
    </Box>
  );
};