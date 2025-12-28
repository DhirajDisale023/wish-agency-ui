import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";

import menuConfig from "../config/menuConfig";
import { brand } from "../config/brand";
import DesktopMenu from "./DesktopMenu";
import MobileMenu from "./MobileMenu";
import useScrollPosition from "../hooks/useScrollPosition";
import logo from "../assets/logo.png";

export default function Header({ onQuote }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrollPosition();

  return (
    <>
      <AppBar
        position="fixed"
        elevation={4}
        sx={{
          top: scrolled ? 0 : 36,
          transition: "top 0.3s ease",
          zIndex: 1200,
        }}
      >
        <Toolbar sx={{ px: { xs: 2, md: 6 } }}>
          {/* BRAND LOGO */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
            }}
          >
            <img
              src={logo}
              alt="Wish Digital Services"
              style={{
                height: 40,
                objectFit: "contain",
              }}
            />

            {/* OPTIONAL: Brand text next to logo */}
            <Typography
              variant="h6"
              sx={{
                ml: 1.5,
                fontWeight: 700,
                color: "white",
                display: { xs: "none", sm: "block" },
              }}
            >
              {brand.name}
            </Typography>
          </Box>

          {/* DESKTOP MENU */}
          <Box sx={{ display: { xs: "none", md: "flex" }, ml: 4 }}>
            <DesktopMenu menus={menuConfig} />
          </Box>

          {/* CTA */}
          <Box sx={{ ml: "auto", display: { xs: "none", md: "block" } }}>
            <Button
              variant="contained"
              color="secondary"
              onClick={onQuote}
              sx={{ textTransform: "none", borderRadius: 2 }}
            >
              Get a Quote
            </Button>
          </Box>

          {/* MOBILE MENU BUTTON */}
          <IconButton
            sx={{ display: { xs: "block", md: "none" }, ml: "auto" }}
            onClick={() => setMobileOpen(true)}
          >
            <MenuIcon sx={{ color: "white" }} />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* MOBILE DRAWER */}
      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        menus={menuConfig}
      />
    </>
  );
}
