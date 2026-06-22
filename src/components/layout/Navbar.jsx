import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, HardHat } from "lucide-react";
import { companyInfo } from "../../data/company";
import { navLinks, ui } from "../../data/labels";
import logo from '../../assets/logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-secondary ${
      isActive ? "text-primary" : "text-text/80"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-60 h-10 rounded-lg  flex items-center justify-center">
              <img
                src={logo}
                alt={`${companyInfo.name} logo`}
              />
            </div>
            <div>
              {/* <span className="block text-lg font-bold text-primary leading-tight">
                {companyInfo.name}
              </span>
              <span className="hidden sm:block text-xs text-text/50">
                {companyInfo.subtitle}
              </span> */}
            </div>
          </Link>

          <ul className="hidden lg:flex items-center gap-8">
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
            className="lg:hidden p-2 rounded-lg text-text hover:bg-gray-100 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? ui.closeMenu : ui.openMenu}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-100">
            <ul className="flex flex-col gap-1 pt-4">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-primary/5 text-primary"
                          : "text-text/80 hover:bg-gray-50"
                      }`
                    }
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li className="px-4 pt-2">
                <Link
                  to="/contact"
                  className="block text-center px-5 py-3 text-sm font-semibold text-white bg-primary rounded-lg hover:bg-primary/90 transition-colors"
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
