import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../../context/useLanguage";
import logo from "../../assets/logo.webp";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, translations } = useLanguage();
  const { companyInfo, navLinks, ui } = translations;
  const languageButtonLabel =
    language === "ar"
      ? "Switch language to English"
      : "تغيير اللغة إلى العربية";
  const toggleLanguage = () => setLanguage(language === "ar" ? "en" : "ar");

  const linkClass = ({ isActive }) =>
    `${styles.navLink} ${isActive ? styles.activeLink : ""}`;

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.navBar}>
          <Link to="/" className={styles.brand}>
            <div className={styles.logo}>
              <img src={logo} alt={`${companyInfo.name} logo`} />
            </div>
          </Link>

          <ul className={styles.desktopLinks}>
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={linkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={toggleLanguage}
            className={`${styles.languageButton} ${styles.desktopLanguage}`}
            aria-label={languageButtonLabel}
          >
            {language === "ar" ? "En" : "Ar"}
          </button>

          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? ui.closeMenu : ui.openMenu}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className={styles.mobileMenu}>
            <ul className={styles.mobileLinks}>
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `${styles.mobileLink} ${isActive ? styles.mobileActiveLink : ""}`
                    }
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li className={styles.mobileItem}>
                <button
                  type="button"
                  onClick={toggleLanguage}
                  className={`${styles.mobileLink} ${styles.mobileLanguage}`}
                  aria-label={languageButtonLabel}
                >
                  {language === "ar" ? "English" : "العربية"}
                </button>
              </li>
              <li className={styles.mobileItemWithSpacing}>
                <Link
                  to="/contact"
                  className={styles.quoteLink}
                  onClick={() => setIsOpen(false)}
                >
                  {ui.getQuote}
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
