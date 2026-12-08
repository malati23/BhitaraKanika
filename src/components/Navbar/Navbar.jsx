import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_LINKS, SITE_INFO } from '../../data/homestayData';
import { BTN_GOLD, CONTAINER_CLASS } from '../../utils/uiClasses';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled || menuOpen
            ? 'h-[72px] sm:h-[74px] bg-forest-950/96 backdrop-blur-[14px] shadow-[0_10px_30px_rgba(8,22,16,0.22)] border-b border-gold-400/16'
            : 'h-[76px] sm:h-[82px] bg-[linear-gradient(180deg,rgba(12,31,23,0.82)_0%,rgba(12,31,23,0)_100%)]'
        }`}
      >
      <div className={`${CONTAINER_CLASS} h-full flex items-center justify-between gap-3 sm:gap-5`}>
        <Link
          to="/"
          className="group inline-flex items-center gap-2.5 sm:gap-3 text-cream-50 min-w-0"
          aria-label={SITE_INFO.name}
        >
          <span className="h-10 sm:h-[46px] px-1 sm:px-1.5 py-1 rounded-lg bg-cream-50/95 border border-gold-400/40 shadow-sm flex items-center justify-center shrink-0 transition-transform duration-[220ms] group-hover:scale-[1.04]">
            <img
              src={SITE_INFO.logo}
              alt={SITE_INFO.name}
              className="h-full w-auto object-contain"
            />
          </span>
          <span className="flex flex-col leading-[1.1] min-w-0">
            <span className="font-display text-[0.98rem] min-[380px]:text-[1.12rem] min-[460px]:text-[1.28rem] font-bold tracking-[0.01em] text-cream-50 truncate">
              Bhitarkanika Mangroves
            </span>
            <span className="text-[0.56rem] min-[420px]:text-[0.68rem] uppercase tracking-[0.12em] sm:tracking-[0.18em] text-gold-400 mt-0.5 truncate">
              Home Stay • Dangamala
            </span>
          </span>
        </Link>

        <nav className="hidden min-[1000px]:flex items-center" aria-label="Primary Navigation">
          <ul className="flex items-center gap-3.5 min-[1160px]:gap-5">
            {NAV_LINKS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `relative text-[0.92rem] font-medium py-1.5 px-0.5 transition-colors duration-[220ms] after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-gold-400 after:transition-transform after:duration-[220ms] after:origin-center hover:text-gold-400 hover:after:scale-x-100 ${
                      isActive
                        ? 'text-gold-400 after:scale-x-100'
                        : 'text-cream-50/88 after:scale-x-0'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3.5 shrink-0">
          <a
            href={`tel:${SITE_INFO.phones[0].replace(/[^+\d]/g, '')}`}
            className="hidden min-[1121px]:inline-flex items-center gap-1.5 text-[0.84rem] font-medium text-cream-50/86 transition-colors duration-[220ms] hover:text-gold-400"
            title={`Call ${SITE_INFO.phones[0]}`}
          >
            <Phone size={15} />
            <span>{SITE_INFO.phones[0]}</span>
          </a>
          <div className="hidden min-[1000px]:block">
            <Link to="/contact" className={`${BTN_GOLD} !py-2.5 !px-5 !text-[0.86rem]`}>
              Book Stay
            </Link>
          </div>
          <button
            type="button"
            className="inline-flex min-[1000px]:hidden bg-cream-50/10 border border-cream-50/25 text-cream-50 w-[42px] h-[42px] rounded-lg items-center justify-center cursor-pointer"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      </header>

      {/* Mobile Drawer (outside header so backdrop-blur never traps fixed positioning) */}
      <div
        className={`fixed left-0 right-0 bottom-0 bg-forest-950 overflow-y-auto z-[999] transition-all duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled || menuOpen ? 'top-[72px] sm:top-[74px]' : 'top-[76px] sm:top-[82px]'
        } ${
          menuOpen
            ? 'opacity-100 visible translate-y-0 pointer-events-auto'
            : 'opacity-0 invisible -translate-y-2.5 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="px-5 sm:px-6 pt-6 pb-10 flex flex-col justify-between min-h-[calc(100dvh-76px)]">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `block py-3 px-4 font-display text-[1.45rem] sm:text-[1.65rem] rounded-lg transition-colors duration-[220ms] hover:bg-gold-400/12 hover:text-gold-400 ${
                      isActive ? 'bg-gold-400/12 text-gold-400' : 'text-cream-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-7 pt-6 border-t border-cream-50/14 flex flex-col gap-3.5">
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className={`${BTN_GOLD} w-full`}
            >
              Book Your Stay
            </Link>
            <a
              href={`tel:${SITE_INFO.phones[0].replace(/[^+\d]/g, '')}`}
              className="inline-flex items-center justify-center gap-2 text-gold-400 font-semibold p-2.5"
            >
              <Phone size={16} />
              <span>{SITE_INFO.phones[0]}</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
