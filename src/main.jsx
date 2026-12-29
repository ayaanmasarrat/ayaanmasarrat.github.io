import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import App from "./App"
import "./styles/global.css"

const redirected = sessionStorage.getItem("spa-redirect")
if (redirected) {
  sessionStorage.removeItem("spa-redirect")
  window.history.replaceState(null, "", redirected)
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
