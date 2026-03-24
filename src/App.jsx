import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import About from "./components/About";
import Menu from "./components/Menu";
import ThemeCake from "./components/ThemeCake";
import ContactUs from "./components/ContactUs";
function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu/>}/>
        <Route path="/ThemeCake" element={<ThemeCake/>}/>
        <Route path="/ContactUs" element={<ContactUs/>}/>
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;