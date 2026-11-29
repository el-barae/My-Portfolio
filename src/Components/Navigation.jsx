import { useRef, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';

export const navigationItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' }
];

export default function Navigation({ activeSection, theme, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuToggle = useRef(null);
  const isDark = theme === 'dark';

  const closeOnEscape = (event) => {
    if (event.key === 'Escape' && isMenuOpen) {
      setIsMenuOpen(false);
      menuToggle.current?.focus();
    }
  };

  return (
    <header className="site-header" onKeyDown={closeOnEscape}>
      <nav className="page-frame site-nav" aria-label="Main navigation">
        <a className="site-brand" href="#home" onClick={() => setIsMenuOpen(false)}>
          <span className="gradient-text">El Barae</span>
        </a>
        <button
          ref={menuToggle}
          className="menu-toggle icon-button"
          type="button"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="navigation-links"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div id="navigation-links" className={`nav-links${isMenuOpen ? ' is-open' : ''}`}>
          {navigationItems.map(({ id, label }) => (
            <a
              key={id}
              className={id === 'contact' ? 'nav-contact' : 'nav-link'}
              href={`#${id}`}
              aria-current={activeSection === id ? 'location' : undefined}
              onClick={() => setIsMenuOpen(false)}
            >
              {label}
              {id === 'contact' && <ArrowUpRight size={15} aria-hidden="true" />}
            </a>
          ))}
        </div>
        <button
          className="theme-toggle icon-button"
          type="button"
          aria-label="Dark mode"
          aria-pressed={isDark}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={onToggleTheme}
        >
          {isDark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
}
