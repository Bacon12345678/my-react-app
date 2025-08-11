// src/main.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import "./index.css";
import { routes } from "./routes"; // ← 不要寫 /index.ts

const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error('找不到 #root，請檢查 index.html 是否含有 <div id="root"></div>');
}

const router = createBrowserRouter(routes);

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
