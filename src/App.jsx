import { Routes, Route } from "react-router-dom";
import { Hero } from "./components/hero";
import { Logo } from "./components/logo";
import {
  Navbar,
  NavbarItem,
  MobileNavbarMenu,
  NavbarSpacer,
  NavbarSection,
} from "./components/navbar";
import { Contact } from "./components/contact";
import { Footer } from "./components/footer";
import { Gallery } from "./components/gallery";

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)]">
      <Navbar>
        <a href="/" aria-label="Apollonie home" className="shrink-0">
          <Logo className="text-[clamp(2.35rem,4vw,4.5rem)]" />
        </a>
        <NavbarSpacer />
        <MobileNavbarMenu />
        <NavbarSection>
          <NavbarItem href="/">Home</NavbarItem>
          <NavbarItem href="/gallery">Gallery</NavbarItem>
          <NavbarItem href="/contact">Contact</NavbarItem>
        </NavbarSection>
      </Navbar>

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>

      <Footer />
    </div>
  );
}
