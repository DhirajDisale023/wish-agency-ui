import { createTheme } from "@mui/material/styles";

export const themes = {
  blue: createTheme({
    palette: {
      mode: "light",
      primary: { main: "#1e88e5" },
      secondary: { main: "#0f3d5e" },
    },
  }),

  green: createTheme({
    palette: {
      mode: "light",
      primary: { main: "#2e7d32" },
      secondary: { main: "#1b5e20" },
    },
  }),

  purple: createTheme({
    palette: {
      mode: "light",
      primary: { main: "#6a1b9a" },
      secondary: { main: "#4a148c" },
    },
  }),

  dark: createTheme({
    palette: {
      mode: "dark",
      primary: { main: "#90caf9" },
    },
  }),
};
