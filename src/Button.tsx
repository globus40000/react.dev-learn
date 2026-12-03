interface ButtonProps {
  title: string;
  disabled: boolean;
}

export const Button = ({ title, disabled }: ButtonProps) => {
  return (
    <button type="button" disabled={disabled}>
      {title}
    </button>
  );
};
