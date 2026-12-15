import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { navLinks } from '../../data/navLinks';
import { useNavbarScroll } from '../../hooks/useNavbarScroll';
import { scrollToSection } from '../../utils/scrollToSection';

const SECTION_IDS = navLinks.map((link) => link.id);

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrolled, activeSection } = useNavbarScroll(SECTION_IDS);
  const location = useLocation();
  const navigate = useNavigate();

  function handleLinkClick(e, id) {
    e.preventDefault();
    setMobileOpen(false);

    if (location.pathname === '/') {
      scrollToSection(id);
    } else {
      navigate(`/#${id}`);
    }
  }

  const linkClass = (id) =>
    `relative text-[15px] font-medium transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-primary after:transition-all after:content-[''] hover:text-foreground hover:after:w-full ${
      activeSection === id ? 'text-foreground after:w-full' : 'text-secondary'
    }`;

  return (
    <>
      <nav
        aria-label="Navegação principal"
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300 ${
          scrolled ? 'border-b border-line bg-background/85 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <Link
          to="/"
          className="text-xl font-bold tracking-tight text-foreground no-underline"
          onClick={() => setMobileOpen(false)}
        >
          DFerreira<span className="text-primary-hover">.</span>
        </Link>

        <ul className="hidden list-none items-center gap-8 md:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className={linkClass(id)} onClick={(e) => handleLinkClick(e, id)}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="flex cursor-pointer flex-col gap-1.5 border-0 bg-transparent p-1 md:hidden"
          aria-label="Menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span
            className={`block h-0.5 w-6 rounded bg-foreground transition-all duration-300 ${
              mobileOpen ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-6 rounded bg-foreground transition-all duration-300 ${
              mobileOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-6 rounded bg-foreground transition-all duration-300 ${
              mobileOpen ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      <div
        id="mobile-menu"
        inert={!mobileOpen ? '' : undefined}
        className={`fixed inset-x-0 top-[65px] z-40 overflow-hidden border-b border-line bg-background/95 backdrop-blur-md transition-all duration-300 md:hidden ${
          mobileOpen ? 'max-h-[300px] py-4 pb-6' : 'max-h-0'
        }`}
      >
        <ul className="flex list-none flex-col items-center gap-2">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="block px-8 py-3 text-base font-medium text-secondary transition-colors hover:text-primary-hover"
                onClick={(e) => handleLinkClick(e, id)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Navbar;
