import type {
  HTMLAttributes,
  ReactNode,
} from "react";

interface Props
  extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;

  className?: string;
}

const Card = ({
  children,
  className = "",
  ...props
}: Props) => {
  return (
    <div
     className={`
      rounded-3xl
      border
bg-white dark:bg-slate-900
border-slate-200 dark:border-slate-800
  shadow-sm
  hover:shadow-2xl
  hover:-translate-y-1
  transition-all
  duration-300
  ${className}
`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;