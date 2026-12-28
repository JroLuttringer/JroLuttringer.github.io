import { createSignal } from "solid-js";
import { A, useLocation } from "@solidjs/router";
import "./Navbar.css";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = createSignal(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen());

  // Helper function to check if a link is active
  const isActive = (path: string) => {
    const pathToCheck = location.pathname;
    return path === '/'
      ? (pathToCheck === '/' || pathToCheck === '')
      : pathToCheck.startsWith(path);
  };

  const navLinks = [
    { href: "/research", label: "Research" },
    { href: "/publications", label: "Publications" },
    { href: "/teaching", label: "Teaching" },
    { href: "/tools", label: "Tools" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav class="navbar">
      <div class="navbar-container">
        <A href="/" class="logo-link">
          <img src="/images/favicon.svg" alt="" />
          Jean-Romain Luttringer
        </A>

        <button
          type="button"
          class="menu-toggle"
          onClick={toggleMenu}
          aria-label="Menu"
          aria-expanded={isMenuOpen()}
          aria-controls="main-menu"
        >
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
        </button>

        <div id="main-menu" class={`navbar-links ${isMenuOpen() ? 'active' : ''}`}>
          {navLinks.map(link => (
            <A
              href={link.href}
              class={`nav-link ${isActive(link.href) ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </A>
          ))}
        </div>
      </div>
    </nav>
  );
}
