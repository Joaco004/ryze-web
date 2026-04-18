import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import styles from "./Navbar.module.css";
// Reemplazar logo.png con el archivo real del logo
import ryzel from '../../assets/logo-ryze-2.png';

const navLinks = [
  { label: "Inicio", to: "hero" },
  { label: "Nosotros", to: "about" },
  { label: "Servicios", to: "services" },
  { label: "Precios", to: "pricing" },
  { label: "Contacto", to: "contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Detectar scroll para aplicar efecto de blur
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cerrar menú al hacer click en un link
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        {/* Logo */}
        <Link to="hero" smooth duration={500} className={styles.logo}>
          <img src={ryzel} alt="Ryze Agency" style={{ height: "52px", width: "auto" }} />
        </Link>

        {/* Links de navegación - desktop */}
        <ul className={`${styles.navLinks} ${menuOpen ? styles.open : ""}`}>
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                smooth
                duration={500}
                offset={-80}
                onClick={handleLinkClick}
                className={styles.navLink}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hamburguesa para mobile */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.active : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
