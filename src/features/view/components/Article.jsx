import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  IconButton,
  Chip,
  Divider,
} from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

import { brown, red, green } from "@mui/material/colors";

import { toggleFavoriteId, getFavoriteIds } from "../utils/favorites";

export const articles = [
  {
    id: 1,
    title: "Café Premium",
    price: 15,
    category: "Café",
    stock: 12,
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    title: "Café Molido",
    price: 18,
    category: "Café",
    stock: 4,
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    title: "Taza Barista",
    price: 12,
    category: "Accesorios",
    stock: 2,
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    title: "Café Orgánico",
    price: 20,
    category: "Café",
    stock: 9,
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80",
  },
];
export const Article = () => {
  const [favorites, setFavorites] = useState(getFavoriteIds());

  const handleFavorite = (id) => {
    const updated = toggleFavoriteId(id);
    setFavorites(updated);
  };

  return (
    <Box sx={{ backgroundColor: "#f5f1ea", py: 8 }}>
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          textAlign="center"
          sx={{
            fontWeight: "bold",
            color: brown[900],
            mb: 6,
          }}
        >
          Todos los Artículos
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
          }}
        >
          {articles.map((article) => {
            const lowStock = article.stock <= 5;
            const isFavorite = favorites.includes(article.id);

            return (
              <Card
                key={article.id}
                sx={{
                  borderRadius: 4,
                  boxShadow: 3,
                  transition: "0.3s",
                  "&:hover": {
                    boxShadow: 8,
                    transform: "translateY(-6px)",
                  },
                }}
              >
                <Box
                  component="img"
                  src={article.image}
                  alt={article.title}
                  sx={{
                    width: "100%",
                    height: 200,
                    objectFit: "cover",
                  }}
                />

                <CardContent>
                  <Chip
                    label={article.category}
                    size="small"
                    sx={{
                      mb: 2,
                      backgroundColor: brown[100],
                    }}
                  />

                  <Typography variant="h6" fontWeight="bold">
                    {article.title}
                  </Typography>

                  <Typography variant="h5" color={brown[700]}>
                    ${article.price}
                  </Typography>

                  <Divider sx={{ my: 2 }} />

                  <Typography
                    variant="body2"
                    sx={{
                      color: lowStock ? red[600] : green[700],
                    }}
                  >
                    {lowStock
                      ? `⚠ Solo quedan ${article.stock}`
                      : `Stock: ${article.stock}`}
                  </Typography>
                </CardContent>

                <CardActions
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    px: 2,
                    pb: 2,
                  }}
                >
                  <IconButton
                    onClick={() => handleFavorite(article.id)}
                    sx={{
                      color: isFavorite ? red[500] : brown[800],
                    }}
                  >
                    {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  </IconButton>

                  <Button
                    variant="contained"
                    startIcon={<ShoppingCartIcon />}
                    sx={{
                      backgroundColor: brown[800],
                      textTransform: "none",
                    }}
                  >
                    Comprar
                  </Button>
                </CardActions>
              </Card>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};
