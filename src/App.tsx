import { useState } from "react";

interface CardProps {
  title: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const Card = ({ title, style, children }: CardProps) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "16px", ...style }}>
      <h3>{title}</h3>
      {children}
    </div>
  );
};

export const App = () => {
  const [value, setValue] = useState("Change me");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.currentTarget.value);
  };

  return (
    <Card
      title="Typed Card"
      style={{ backgroundColor: "#f9f9f9", borderRadius: "8px" }}
    >
      <input value={value} onChange={handleChange} />
      <p>Value: {value}</p>
    </Card>
  );
};
