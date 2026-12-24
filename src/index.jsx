import React from "react";
import ReactDOM from "react-dom/client";
import App from "./route/App";
import { BrowserRouter } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

// BASE_URL may be a full URL, while the router only needs its path
const basename =
  new URL(import.meta.env.BASE_URL, window.location.origin).pathname.replace(
    /\/+$/,
    "",
  ) || "/";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
