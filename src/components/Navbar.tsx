import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const location = useLocation();

  const getLinkClass = (path: string) => {
    const baseClass = "font-button text-button transition-colors duration-200 active:scale-95";
    if (location.pathname === path || (path !== "/" && location.pathname.startsWith(path))) {
      return `${baseClass} text-primary border-b-2 border-primary pb-1`;
    }
    return `${baseClass} text-on-surface-variant hover:text-primary`;
  };

  const getMobileLinkClass = (path: string) => {
    const baseClass = "font-headline-lg";
    if (location.pathname === path || (path !== "/" && location.pathname.startsWith(path))) {
      return `${baseClass} text-primary`;
    }
    return `${baseClass} text-on-surface`;
  };

  const closeMobileNav = () => setIsMobileNavOpen(false);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant shadow-sm">
        <div className="max-w-container-max mx-auto flex justify-between items-center px-gutter py-4">
          <Link to="/" className="font-headline-md text-headline-md text-primary font-bold">
            prosoft-Beratung
          </Link>
          
          <div className="hidden md:flex gap-8 items-center">
            <Link to="/" className={getLinkClass('/')}>Home</Link>
            <Link to="/beratung" className={getLinkClass('/beratung')}>Beratungsleistung</Link>
            <Link to="/about" className={getLinkClass('/about')}>Über uns</Link>
            <Link to="/contact" className={getLinkClass('/contact')}>Kontakt</Link>
            
            <button className="bg-primary text-on-primary px-6 py-2 rounded-lg font-button text-button hover:bg-primary-container transition-all active:scale-95 flex items-center gap-2 group cursor-pointer">
              Termin buchen
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-primary cursor-pointer" 
            onClick={() => setIsMobileNavOpen(true)}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      {isMobileNavOpen && (
        <div className="fixed inset-0 z-[60] bg-surface p-6 flex flex-col gap-6 md:hidden">
          <div className="flex justify-between items-center mb-8">
            <span className="font-headline-md text-primary font-bold">Menu</span>
            <button className="cursor-pointer" onClick={closeMobileNav}>
              <span className="material-symbols-outlined text-on-surface">close</span>
            </button>
          </div>
          <Link to="/" onClick={closeMobileNav} className={getMobileLinkClass('/')}>Home</Link>
          <Link to="/beratung" onClick={closeMobileNav} className={getMobileLinkClass('/beratung')}>Beratungsleistung</Link>
          <Link to="/about" onClick={closeMobileNav} className={getMobileLinkClass('/about')}>Über uns</Link>
          <Link to="/contact" onClick={closeMobileNav} className={getMobileLinkClass('/contact')}>Kontakt</Link>
          <button className="bg-primary text-on-primary w-full py-4 rounded-lg font-button text-button mt-auto cursor-pointer hover:bg-primary-container">
            Termin buchen
          </button>
        </div>
      )}
    </>
  );
}
