import { createSignal, Show } from "solid-js";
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
        <A href="/" class="logo-link" aria-label="Jean-Romain Luttringer, home">
          <svg viewBox="0 0 24 24" fill="none" stroke="#0f2138" stroke-width="1.7" aria-hidden="true">
            <path d="M12 5L4.5 14M12 5l7.5 9M4.5 14L12 20M19.5 14L12 20M4.5 14h15" />
            <g fill="#fff">
              <circle cx="4.5" cy="14" r="2.6" />
              <circle cx="19.5" cy="14" r="2.6" />
              <circle cx="12" cy="20" r="2.6" />
            </g>
            <circle cx="12" cy="5" r="3" fill="#e8622a" stroke="none" />
          </svg>
          {/* The home page already displays the name in full size */}
          <Show when={location.pathname !== "/"}>Jean-Romain Luttringer</Show>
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
