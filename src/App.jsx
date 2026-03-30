import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import ThemeCake from "./components/ThemeCake";
import LikeOurProducts from "./components/LikeOurProducts";
import BestSellers from "./components/BestSeller";
import ContactUs from "./components/ContactUs";

import EasterSpecials from "./components/EasterSpecials";
import Theobroma from "./components/Theobroma";

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Menu />
      <ThemeCake />
      <LikeOurProducts />
      <BestSellers />
      <ContactUs />
    </>
  );
}

function Layout() {
  const location = useLocation();
  const hideLayout = location.pathname === "/theobroma";

  return (
    <>
      {!hideLayout && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/easter-specials" element={<EasterSpecials />} />
        <Route path="/theobroma" element={<Theobroma />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;