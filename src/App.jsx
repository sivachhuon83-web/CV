import React from "react";
import { Link, Route, Routes } from "react-router-dom";
import Home from "./assets/Page/Home";
import AboutPage from "./assets/Page/AboutPage";
import Contact from "./assets/Page/Contact";
import Product from "./assets/Page/Product";
import NavBar from "./components/NavBar";
import NotFound from "./assets/Page/NotFound";
function App() {
  return (
    <>
    <div className="max-w-6xl mx-auto ">

   <NavBar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/aboutpage" element={<AboutPage/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/product" element={<Product/>} />
        <Route path="*" element={<NotFound/>} />
      </Routes>
    </div>
    </>
  );
}

export default App;
