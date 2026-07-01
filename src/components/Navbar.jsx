import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FiMenu, FiX, FiSun, FiMoon, FiFeather } from "react-icons/fi";
import "./Navbar.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/blogs", label: "Blogs" },
  { to: "/categories", label: "Categories" },
  { to: "/add-blog", label: "Write" },
];

function Navbar({ darkMode, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" onClick={() => setOpen(false)}>
          <FiFeather />
          <span>Inkline</span>
        </Link>

        <nav className={`navbar-links ${open ? "is-open" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => `navbar-link ${isActive ? "active" : ""}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            className="btn btn-icon"
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
            title="Toggle dark mode"
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>
          <button
            className="navbar-burger"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
