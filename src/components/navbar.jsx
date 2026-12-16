import { useState } from "react";
import clinic from "../config/clinic";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">
      <a href="/" className="navbar-logo" onClick={closeMenu}>
        {clinic.name}
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#doctor" onClick={closeMenu}>Our Doctor</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
        <a href="#appointment" className="mobile-booking" onClick={closeMenu}>
          Book Appointment
        </a>
      </div>

      <a href="#appointment" className="navbar-button">
        Book Appointment
      </a>
    </nav>
  );
}

export default Navbar;