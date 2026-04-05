import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import './index.css'
// import App from "./App.jsx";
// import "./QrCode.css";
import QrCode from "./components/QrCode.jsx";
import './Reg_Form.css'
import { Reg_Form } from "./components/Reg_Form.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    {/* <QrCode/> */}
    <Reg_Form />
  </StrictMode>,
);
