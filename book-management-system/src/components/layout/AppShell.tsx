import type { ReactNode } from "react";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

interface Props {
  children: ReactNode;
}

const AppShell = ({ children }: Props) => {
  return (
    <div
      className="
        min-h-screen
        bg-slate-50
        text-slate-900

        dark:bg-slate-900
        dark:text-white

        transition-colors
        duration-300
      "
    >
      <Sidebar />

      <div className="md:ml-70">
        <Navbar />

        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppShell;