import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import TopBar from "./components/TopBar";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/services/Services";
import Contact from "./pages/Contact";
import GetQuote from "./pages/GetQuote";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/get-quote" element={<GetQuote />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
