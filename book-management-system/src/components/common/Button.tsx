import type { ButtonHTMLAttributes, ReactNode } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "danger";
}

const Button = ({
  children,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  variant = "primary",
  className = "",
  ...props
}: Props) => {
  const variants = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white",

    secondary:
      "bg-slate-100 hover:bg-slate-200 text-slate-800",

    danger:
      "bg-red-500 hover:bg-red-600 text-white",
  };

  return (
    <button
      className={`
  inline-flex
  items-center
  justify-center
  gap-2
  px-5
  h-12
  rounded-2xl
  bg-blue-600
  text-white
  font-semibold
  hover:bg-blue-700
  active:scale-[0.98]
  transition-all
  duration-200
  disabled:opacity-50
  disabled:pointer-events-none
  ${className}
`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;