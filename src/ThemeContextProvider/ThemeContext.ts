import { createContext } from "react";

export type Theme = "light" | "dark" | "system";

export const ThemeContext = createContext<Theme>("system");
