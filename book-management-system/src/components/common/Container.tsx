import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const Container = ({ children }: Props) => {
  return (
    <div className="max-w-7xl mx-auto w-full">
      {children}
    </div>
  );
};

export default Container;