import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

import HomeIcon from "@mui/icons-material/Home";
import ArticleIcon from "@mui/icons-material/Article";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import PersonIcon from "@mui/icons-material/Person";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SearchIcon from "@mui/icons-material/Search";
import MenuIcon from "@mui/icons-material/Menu";

import {
  AppBar,
  Toolbar,
  Button,
  Stack,
  Typography,
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Badge,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import { brown } from "@mui/material/colors";

import {
  getFavoriteIds,
  FAVORITES_STORAGE_EVENT,
} from "../../view/utils/favorites";

import { getCart, CART_STORAGE_EVENT } from "../../view/utils/card";

export const Header = () => {
  const [favoritesCount, setFavoritesCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [openMenu, setOpenMenu] = useState(false);

  useEffect(() => {
    const updateFavorites = () => {
      setFavoritesCount(getFavoriteIds().length);
    };

    const updateCart = () => {
      setCartCount(getCart().length);
    };

    // carga inicial
    updateFavorites();
    updateCart();

    window.addEventListener(FAVORITES_STORAGE_EVENT, updateFavorites);
    window.addEventListener(CART_STORAGE_EVENT, updateCart);

    return () => {
      window.removeEventListener(FAVORITES_STORAGE_EVENT, updateFavorites);
      window.removeEventListener(CART_STORAGE_EVENT, updateCart);
    };
  }, []);

  const menuItems = [
    { text: "Inicio", icon: <HomeIcon />, to: "/" },
    { text: "Artículos", icon: <ArticleIcon />, to: "/article" },
    { text: "Ofertas", icon: <LocalOfferIcon />, to: "/offers" },
    { text: "Mi Cuenta", icon: <PersonIcon />, to: "/account" },
    { text: "Mis Compras", icon: <ShoppingBagIcon />, to: "/purchases" },
    { text: "Favoritos", icon: <FavoriteIcon />, to: "/favorites" },
  ];

  return (
    <>
      <AppBar position="fixed" sx={{ backgroundColor: brown[400] }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* MENU MOBILE */}
          <IconButton
            sx={{ display: { md: "none" }, color: "white" }}
            onClick={() => setOpenMenu(true)}
          >
            <MenuIcon />
          </IconButton>

          {/* LOGO */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              letterSpacing: 1,
            }}
          >
            𝐂𝐨𝐟𝐟𝐞 𝐄𝐱𝐩𝐫𝐞𝐬𝐬
          </Typography>

          {/* MENU DESKTOP */}
          <Stack
            direction="row"
            spacing={1}
            sx={{ display: { xs: "none", md: "flex" } }}
          >
            {menuItems.map((item) => (
              <Button
                key={item.text}
                component={NavLink}
                to={item.to}
                startIcon={
                  item.text === "Favoritos" ? (
                    <Badge badgeContent={favoritesCount} color="error">
                      {item.icon}
                    </Badge>
                  ) : (
                    item.icon
                  )
                }
                sx={{
                  color: "white",
                  textTransform: "none",
                  fontWeight: 500,
                  borderRadius: 2,
                  px: 2,
                  "&:hover": {
                    backgroundColor: brown[600],
                  },
                  "&.active": {
                    backgroundColor: brown[600],
                  },
                }}
              >
                {item.text}
              </Button>
            ))}
          </Stack>

          {/* BUSCADOR + CARRITO */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                backgroundColor: "white",
                borderRadius: 3,
                px: 2,
                py: 0.5,
                width: { xs: 120, md: 250 },
              }}
            >
              <TextField
                size="small"
                variant="standard"
                placeholder="Buscar..."
                fullWidth
                InputProps={{
                  disableUnderline: true,
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: brown[700] }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            {/* CARRITO */}
            <IconButton component={NavLink} to="/cart" sx={{ color: "white" }}>
              <Badge badgeContent={cartCount} color="error">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* DRAWER MOBILE */}
      <Drawer anchor="left" open={openMenu} onClose={() => setOpenMenu(false)}>
        <Box sx={{ width: 250 }}>
          <List>
            {menuItems.map((item) => (
              <ListItem key={item.text} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={item.to}
                  onClick={() => setOpenMenu(false)}
                >
                  <ListItemIcon>
                    {item.text === "Favoritos" ? (
                      <Badge badgeContent={favoritesCount} color="error">
                        {item.icon}
                      </Badge>
                    ) : (
                      item.icon
                    )}
                  </ListItemIcon>

                  <ListItemText primary={item.text} />
                </ListItemButton>
              </ListItem>
            ))}

            {/* CARRITO MOBILE */}
            <ListItem disablePadding>
              <ListItemButton
                component={NavLink}
                to="/cart"
                onClick={() => setOpenMenu(false)}
              >
                <ListItemIcon>
                  <Badge badgeContent={cartCount} color="error">
                    <ShoppingCartIcon />
                  </Badge>
                </ListItemIcon>

                <ListItemText primary="Carrito" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* espacio para no tapar contenido */}
      <Toolbar />
    </>
  );
};
