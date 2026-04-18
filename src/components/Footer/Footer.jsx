import { Link } from "react-scroll";
import { FaInstagram, FaTiktok, FaLinkedin } from "react-icons/fa";
import styles from "./Footer.module.css";
// Reemplazar logo.png con el archivo real del logo
import logoImg from "../../assets/logo-ryze.png";

const navLinks = [
  { label: "Inicio", to: "hero" },
  { label: "Servicios", to: "services" },
  { label: "Precios", to: "pricing" },
  { label: "Contacto", to: "contact" },
];

const socials = [
  { icon: <FaInstagram />, href: "#", label: "Instagram" },
  { icon: <FaTiktok />, href: "#", label: "TikTok" },
  { icon: <FaLinkedin />, href: "#", label: "LinkedIn" },
];

const Footer = () => {
  return (
    <footer className={styles.footer}>
      {/* Línea superior con gradiente */}
      <div className={styles.gradientLine} />

      <div className={`${styles.container} container`}>
        {/* Logo y descripción */}
        <div className={styles.brand}>
          <img src={logoImg} alt="Ryze Agency" style={{ height: "140px", width: "auto", maxWidth: "500px", objectFit: "contain", objectPosition: "left center" }} />
          <p className={styles.tagline}>
            Hacemos crecer tu marca en el mundo digital.
          </p>
        </div>

        {/* Links rápidos */}
        <div className={styles.linksSection}>
          <h4 className={styles.linksTitle}>Navegación</h4>
          <ul className={styles.linksList}>
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  smooth
                  duration={500}
                  offset={-80}
                  className={styles.footerLink}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Redes sociales */}
        <div className={styles.socialsSection}>
          <h4 className={styles.linksTitle}>Seguinos</h4>
          <div className={styles.socials}>
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className={styles.socialIcon}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className={styles.copyright}>
        <p>© 2025 Ryze Agency. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
