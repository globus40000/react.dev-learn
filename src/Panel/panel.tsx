interface PanelProps {
  heading: string;
  children: React.ReactNode;
  containerStyle?: React.CSSProperties;
}

export const Panel = ({ heading, children, containerStyle }: PanelProps) => {
  return (
    <div style={{ ...containerStyle }}>
      <h2>{heading}</h2>
      {children}
    </div>
  );
};
