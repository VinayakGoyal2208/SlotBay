import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/react";
import { getRouter } from "./router";
import "./website.css";
const router = getRouter();
// The server supplies crawler metadata; the router owns head tags after mounting.
document.querySelectorAll("[data-server-seo]").forEach((el) => el.remove());
createRoot(document.getElementById("root")).render(
  _jsx(StrictMode, {
    children: _jsxs("div", {
      children: [_jsx(RouterProvider, { router: router }), _jsx(Analytics, {})],
    }),
  }),
);
