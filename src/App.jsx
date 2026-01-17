import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Hero } from "./components/hero";
import { Logo } from "./components/logo";
import { Contact } from "./components/contact";
import { Navbar, NavbarItem, NavbarSpacer, NavbarSection } from "./components/navbar";
import { Footer } from "./components/footer";
import { Gallery } from "./components/gallery";

// src/App.jsx
export default function App() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar>
        <a href="/" aria-label="Home">
          <Logo className="text-[clamp(2.5rem,6vw+1rem,5.625rem)]" />
        </a>
        <NavbarSpacer />
        <NavbarSection>
          <NavbarItem href="/gallery">Gallery</NavbarItem>
          <NavbarItem href="/contact">Contact Us</NavbarItem>
        </NavbarSection>
      </Navbar>

      {/* Routes decide what shows under the navbar */}
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
      <Footer />
    </div>
  );
}