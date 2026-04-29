import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./router/routes";
import { ThemeProvider } from "./app/providers/theme-provider";
import { AppQueryProvider } from "./app/providers/query-provider";
import { Toaster } from "./components/ui/toast";
import "./styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider>
      <AppQueryProvider>
        <RouterProvider router={router} />
        <Toaster />
      </AppQueryProvider>
    </ThemeProvider>
  </React.StrictMode>
);
