import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  InputBase,
  Badge,
} from "@mui/material";

import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import SearchIcon from "@mui/icons-material/Search";
import PersonOutlineIcon from "@mui/icons-material/Person";
import { useState } from "react";
import { NavLink } from "react-router-dom";

function Header() {
  const [cartCount, setCartCount] = useState(0); // State to hold the cart count
  const [searchQuery, setSearchQuery] = useState(""); // State to hold the search query
  return (
    <AppBar position="static" sx={{ width: "100%", boxSizing: "border-box" }}>
      <Toolbar sx={{ width: "100%", boxSizing: "border-box" }}>
        <Box sx={{ display: "flex", flexDirection: "row", width: "100%" }}>
          {/* Website Logo */}
          <Box sx={{ display: "flex", alignItems: "left", ml: 1 }}>
            <Typography
              variant="h5"
              component={NavLink}
              to="/"
              sx={{
                color: "inherit",
                textDecoration: "none",
              }}
            >
              ShopEase
            </Typography>
            {/* Products navigation */}
            <Button
              component={NavLink}
              to="/products"
              color="inherit"
              sx={{
                ml: 2,
                "&.active": {
                  fontWeight: "bold",
                  textDecoration: "none",
                },
              }}
            >
              Products
            </Button>
          </Box>
          <Box sx={{ alignItems: "flex-end", ml: "auto", display: "flex" }}>
            {/* Search Bar */}
            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
                bgcolor: "white",
                borderRadius: 1,
                px: 1,
                alignItems: "center",
              }}
            >
              <SearchIcon color="action" sx={{ height: "1.25rem" }} />
              <InputBase
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </Box>

            {/* Account Icon */}
            <IconButton color="inherit">
              <PersonOutlineIcon />
            </IconButton>

            {/* Cart Icon */}
            <IconButton
              color="inherit"
              component={NavLink}
              to="/cart"
              sx={{
                "&.active": {
                  color: "yellow",
                },
              }}
            >
              <Badge badgeContent={cartCount} color="error" showZero>
                <ShoppingCartOutlinedIcon />
              </Badge>
            </IconButton>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
