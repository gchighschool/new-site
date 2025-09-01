import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/global.scss";

const Layout = ({ children }) => {
  return (
    <div className="bg-light font-sans">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;