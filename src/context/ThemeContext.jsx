import { useLayoutEffect, useState } from "react";
import { ThemeContext } from "./theme";
export default function ThemeProvider({ children }) {
  const [dark, theme] = useState(() => localStorage.theme === "dark");
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    localStorage.theme = dark ? "dark" : "light";
  }, [dark]);
  return (
    <ThemeContext.Provider value={{ dark, theme }}>
      {children}
    </ThemeContext.Provider>
  );
}
