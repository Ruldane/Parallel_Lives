import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import "./app/fonts";
import { StudioProvider } from "./app/studio-state";
import "./app/tokens.css";
import "./ui/ui.css";

const queries = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
});

const root = document.getElementById("root");
if (!root) throw new Error("Missing root element");
createRoot(root).render(
  <StrictMode>
    <QueryClientProvider client={queries}>
      <StudioProvider>
        <App />
      </StudioProvider>
    </QueryClientProvider>
  </StrictMode>,
);
