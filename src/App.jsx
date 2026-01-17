import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Threats from "./components/Threats";
import Impact from "./components/Impacts";
import Tips from "./components/Tips";
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  
  useState(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div>
      <HashRouter>
        <Header />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/threats" element={<Threats />} />
          <Route path="/impacts" element={<Impact />} />
          <Route path="/tips" element={<Tips />} />
        </Routes>
      </HashRouter>
    </div>
  );
}

export default App;
