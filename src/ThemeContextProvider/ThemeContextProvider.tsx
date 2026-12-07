import { useState, type ReactNode } from "react";
import { ThemeContext, type Theme } from "./ThemeContext";

export const ThemeContextProvider = ({ children }: { children: ReactNode }) => {
  const [theme] = useState<Theme>("light");

  return <ThemeContext value={theme}>{children}</ThemeContext>;
};
