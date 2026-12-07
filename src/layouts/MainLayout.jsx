import React from "react";
import Header from "../components/layout/Header/Header";
import Footer from "../components/layout/Footer/Footer";

const MainLayout = ({ children, headerBg = "#fff" }) => {
  return (
    <div className="app-layout">
      <Header bgColor={headerBg} />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
