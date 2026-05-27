import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { useSettingsStore } from "./store/settings.store";
import { router } from "./routes/AppRoutes";
import { queryClient } from "./api/queryClient";

import "./app.css";
const darkMode =
  useSettingsStore
    .getState()
    .darkMode;

if (darkMode) {
  document.documentElement.classList.add(
    "dark"
  );
}
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />

      <Toaster
  position="top-right"
  toastOptions={{
    style: {
      borderRadius: "16px",
      background: "#fff",
      color: "#0f172a",
      padding: "16px",
      boxShadow:
        "0 10px 40px rgba(0,0,0,0.12)",
    },
  }}
/>
    </QueryClientProvider>
  </React.StrictMode>
);