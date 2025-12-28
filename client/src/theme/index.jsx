import { createContext, useContext, useMemo, useState } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { themes } from "./themes";

const ThemeContext = createContext();

export const useThemeMode = () => useContext(ThemeContext);

export function AppThemeProvider({ children }) {
  const [themeName, setThemeName] = useState(
    localStorage.getItem("theme") || "blue"
  );

  const theme = useMemo(() => themes[themeName], [themeName]);

  const changeTheme = (name) => {
    setThemeName(name);
    localStorage.setItem("theme", name);
  };

  return (
    <ThemeContext.Provider value={{ themeName, changeTheme }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}
