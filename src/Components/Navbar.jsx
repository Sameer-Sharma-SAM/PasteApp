
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import '../style/Navbar.css'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* LOGO */}
      <h1 className="navbar-logo">
        Paste<span>App</span>
        <span className="navbar-heart">♡</span>
      </h1>

      {/* HAMBURGER (mobile) */}
      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span className={`bar ${menuOpen ? "open" : ""}`} />
        <span className={`bar ${menuOpen ? "open" : ""}`} />
        <span className={`bar ${menuOpen ? "open" : ""}`} />
      </button>

      {/* NAV LINKS */}
      <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
        <NavLink
          to="/"
          className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          onClick={() => setMenuOpen(false)}
        >
          Home
        </NavLink>
        <NavLink
          to="/paste"
          className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          onClick={() => setMenuOpen(false)}
        >
          All Pastes
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;