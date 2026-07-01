import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Header from "./simantic/Header.jsx";
import MyApp from "./simantic/MyApp.jsx";
import MyApp2 from "./simantic/MyApp2.jsx";
import Footer from "./simantic/Footer.jsx";
import MyApp3 from "./simantic/MyApp3.jsx";
import MyUseReducer from "./simantic/MyUseReducer.jsx";
import WithoutMyCallback from "./simantic/WithoutMyCallback.jsx";
import WithoutMyCustomHook from "./simantic/WithoutMyCustomHook.jsx";
import WithoutMyUseMemo from "./simantic/WithoutMyUseMemo.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <>
      <Header />
      {/* <MyApp />
      <MyApp2 />
      <MyApp3/> */}
      {/* <WithoutMyCallback/> */}
      {/* <WithoutMyUseMemo/> */}
      <WithoutMyCustomHook />
      {/* <MyUseReducer/> */}
      <Footer />
    </>
  </StrictMode>,
);
