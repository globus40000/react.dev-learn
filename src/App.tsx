import { MyComponent } from "./MyComponent/MyComponent";
import { ThemeContextProvider } from "./ThemeContextProvider/ThemeContextProvider";

export const App = () => {
  return (
    <ThemeContextProvider>
      <MyComponent />
    </ThemeContextProvider>
  );
};
