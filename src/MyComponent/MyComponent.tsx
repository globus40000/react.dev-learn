import { use } from "react";
import { ThemeContext } from "../ThemeContextProvider/ThemeContext";

export const MyComponent = () => {
  const theme = use(ThemeContext);

  return (
    <div>
      <p>Current theme: {theme}</p>
    </div>
  );
};
