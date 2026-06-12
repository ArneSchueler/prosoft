import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant mt-auto">
      <div className="max-w-container-max mx-auto px-gutter py-section-padding">
        <div className="flex flex-col md:flex-row justify-between gap-12">
          
          <div className="space-y-6 max-w-sm">
            <div className="font-headline-sm text-headline-sm text-primary font-bold">
              prosoft-Beratung
            </div>
            <p className="font-body-md text-on-surface-variant">
              Ihr Partner für operative Exzellenz und strategische Beratung im
              Facility Management und Unternehmensservice.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-16">
            <div className="flex flex-col gap-4">
              <span className="font-label-bold text-on-surface">Services</span>
              <Link to="/beratung" className="text-on-surface-variant hover:text-primary transition-all">Reinigung</Link>
              <Link to="/beratung" className="text-on-surface-variant hover:text-primary transition-all">Sicherheit</Link>
              <Link to="/beratung" className="text-on-surface-variant hover:text-primary transition-all">Logistik</Link>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-label-bold text-on-surface">Unternehmen</span>
              <Link to="/about" className="text-on-surface-variant hover:text-primary transition-all">Über uns</Link>
              <Link to="/" className="text-on-surface-variant hover:text-primary transition-all">Karriere</Link>
              <Link to="/" className="text-on-surface-variant hover:text-primary transition-all">Blog</Link>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-label-bold text-on-surface">Rechtliches</span>
              <Link to="/" className="text-on-surface-variant hover:text-primary underline transition-all">Impressum</Link>
              <Link to="/" className="text-on-surface-variant hover:text-primary underline transition-all">Datenschutz</Link>
              <Link to="/" className="text-on-surface-variant hover:text-primary underline transition-all">AGB</Link>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-body-md text-on-surface-variant">
            © 2024 prosoft-Beratung. Alle Rechte vorbehalten.
          </span>
          <div className="flex gap-6">
            <a href="#" className="text-primary hover:opacity-100 opacity-80 transition-opacity" aria-label="Language">
              <span className="material-symbols-outlined">language</span>
            </a>
            <a href="mailto:contact@prosoft.de" className="text-primary hover:opacity-100 opacity-80 transition-opacity" aria-label="Mail">
              <span className="material-symbols-outlined">mail</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
