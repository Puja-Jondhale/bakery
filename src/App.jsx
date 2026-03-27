import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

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
import OnlineOrdering from "./components/OnlineOrdering";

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

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/easter-specials" element={<EasterSpecials />} />
        <Route path="/online-ordering" element={<OnlineOrdering />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;