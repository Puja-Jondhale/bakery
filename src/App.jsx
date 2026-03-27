import React from "react";
import { BrowserRouter as Router } from "react-router-dom"; // <-- Import Router
import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import About from "./components/About";
import Menu from "./components/Menu";
import ThemeCake from "./components/ThemeCake";
import LikeOurProducts from "./components/LikeOurProducts";
import BestSellers from "./components/BestSeller";
import ContactUs from "./components/ContactUs";

function App() {
  return (
    <Router>
      <Header />
      <Hero />
      <About />
      <Menu />
      <ThemeCake />
      <LikeOurProducts/>
      <BestSellers/>
      <ContactUs />
      <Footer />
    </Router>
  );
}

export default App;