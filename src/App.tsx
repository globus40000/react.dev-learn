import { useState } from "react";

export const App = () => {
  const [value, setValue] = useState("Change me");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.currentTarget.value);
  };

  return (
    <div>
      <input value={value} onChange={handleChange} />
      <p>Value: {value}</p>
    </div>
  );
};
