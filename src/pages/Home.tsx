import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="pt-[72px]">
      {/* Hero Section */}
      <section className="relative min-h-[870px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            alt="Moderne Architektur"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnx_jObPQE7fyEmEwB5Yl_JWXTzmesjzhi46tTVm0O1WfUjQjfLz2zG587lT6eHw6h7a2V76JCyD9iAWFDkSPB7FXcMs9Em6rLyRoWcGgIqCdCaVohpzFCBXVyJEJR2Yyxp0iUbriV8uskK4niWJl-jyam0d_0vxUCqnaUJhKlYcGUIEanlw5Eg57AZeCAkkQ1hGkqJtQv5C6YARHVJpfcFGqRng7WevrO6TVZe1r1-8l_BJwJm6Yav1itVHNjriweGrvoHUx3ofQ"
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-gutter w-full">
          <div className="max-w-2xl">
            <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full font-label-bold text-label-bold mb-6 tracking-wide">
              STRATEGISCHE PROZESSOPTIMIERUNG
            </span>
            <h1 className="font-headline-xl text-headline-xl text-on-surface mb-6 md:leading-[1.1]">
              Wir optimieren Ihre Unternehmensprozesse
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-xl">
              Durch gezielte Analyse und moderne Strukturen heben wir Ihre
              Effizienz auf ein neues Level. Wir begleiten Sie bei der
              Transformation Ihrer Betriebsabläufe.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="bg-primary text-on-primary px-8 py-4 rounded-lg font-button text-button hover:shadow-lg transition-all flex items-center gap-2 group cursor-pointer">
                Beratung anfragen
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                  trending_up
                </span>
              </Link>
              <Link to="/beratung" className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-button text-button hover:bg-primary/5 transition-all cursor-pointer">
                Leistungskatalog
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Intro Section */}
      <section className="py-section-padding bg-surface">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="grid md:grid-cols-3 gap-gutter text-center">
            <div className="p-8 border border-outline-variant bg-surface-container-lowest rounded-xl hover-lift">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="material-symbols-outlined text-primary text-3xl">account_tree</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-3">Strukturen verbessern</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Wir schaffen klare Verantwortlichkeiten und transparente
                Kommunikationswege in Ihrem Team.
              </p>
            </div>
            <div className="p-8 border border-outline-variant bg-surface-container-lowest rounded-xl hover-lift">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="material-symbols-outlined text-primary text-3xl">analytics</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-3">Kostenpotenziale identifizieren</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Durch datengestützte Analysen decken wir verborgene
                Einsparmöglichkeiten in allen Ebenen auf.
              </p>
            </div>
            <div className="p-8 border border-outline-variant bg-surface-container-lowest rounded-xl hover-lift">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="material-symbols-outlined text-primary text-3xl">speed</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-3">Prozesse effizient gestalten</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Wir implementieren Lean-Methoden, um Reibungsverluste zu
                minimieren und Durchlaufzeiten zu senken.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Overview (Bento Style) */}
      <section className="py-section-padding bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-xl">
              <h2 className="font-headline-lg text-headline-lg mb-4">Unsere Schwerpunkte</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Spezialisierte Expertise für Ihre Facility-Management- und
                Verwaltungsbereiche. Wir denken ganzheitlich und handeln
                präzise.
              </p>
            </div>
            <Link to="/beratung" className="text-primary font-button flex items-center gap-2 group">
              Alle Leistungen sehen
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_right_alt
              </span>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-6 md:grid-rows-2 gap-6">
            {/* Service 1 */}
            <div className="md:col-span-3 md:row-span-1 bg-surface-container-lowest border border-outline-variant rounded-xl p-8 hover-lift flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-primary text-4xl mb-6">cleaning_services</span>
                <h3 className="font-headline-md text-headline-md mb-2">Unterhaltsreinigung</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Optimierung von Reinigungsintervallen, Personaleinsatzplänen
                  und Materialmanagement für höchste Hygienestandards bei
                  minimalen Kosten.
                </p>
              </div>
            </div>
            {/* Service 2 */}
            <div className="md:col-span-3 md:row-span-1 bg-surface-container-lowest border border-outline-variant rounded-xl p-8 hover-lift flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-primary text-4xl mb-6">restaurant</span>
                <h3 className="font-headline-md text-headline-md mb-2">Küche</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Effizienzsteigerung in der Gemeinschaftsverpflegung – vom
                  Wareneinkauf bis zur Essensausgabe.
                </p>
              </div>
            </div>
            {/* Service 3 */}
            <div className="md:col-span-2 md:row-span-1 bg-surface-container-lowest border border-outline-variant rounded-xl p-8 hover-lift">
              <span className="material-symbols-outlined text-primary text-4xl mb-6">shield</span>
              <h3 className="font-headline-md text-headline-md mb-2">Wachdienst</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Sicherheitskonzepte, die Schutz bieten ohne den Betriebsablauf
                zu stören.
              </p>
            </div>
            {/* Service 4 */}
            <div className="md:col-span-2 md:row-span-1 bg-surface-container-lowest border border-outline-variant rounded-xl p-8 hover-lift">
              <span className="material-symbols-outlined text-primary text-4xl mb-6">account_balance</span>
              <h3 className="font-headline-md text-headline-md mb-2">Finanzdienstleistungen</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Prüfung von Rechnungsabläufen und Implementierung digitaler
                Buchhaltungsprozesse.
              </p>
            </div>
            {/* Service 5 */}
            <div className="md:col-span-2 md:row-span-1 rounded-xl p-8 hover-lift bg-surface-container-lowest border border-outline-variant">
              <span className="material-symbols-outlined text-4xl mb-6 text-primary">local_shipping</span>
              <h3 className="font-headline-md text-headline-md mb-2">Hol- und Bringdienste</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Logistik-Optimierung für interne Warenströme und
                Dokumententransport.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-section-padding">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="bg-surface-container-highest rounded-3xl p-12 md:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
              <span className="material-symbols-outlined text-[200px] absolute -right-10 -top-10 rotate-12">
                handshake
              </span>
            </div>
            <div className="relative z-10 max-w-xl">
              <h2 className="font-headline-xl text-headline-xl mb-6">
                Bereit für den nächsten Schritt?
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-10">
                Lassen Sie uns in einem unverbindlichen Gespräch analysieren,
                wie wir Ihre Prozesse konkret verbessern können.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="bg-primary text-on-primary px-10 py-5 rounded-lg font-button text-button hover:bg-primary-container shadow-md transition-all flex justify-center items-center gap-2 group">
                  Termin vereinbaren
                  <span className="material-symbols-outlined group-hover:scale-110 transition-transform">
                    event_available
                  </span>
                </Link>
                <Link to="/contact" className="bg-surface-container-lowest text-primary border border-outline-variant px-10 py-5 rounded-lg font-button text-button hover:bg-surface-bright transition-all flex justify-center items-center">
                  Rückruf anfordern
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
