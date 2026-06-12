import ServiceCard from '../components/ServiceCard';

export default function Beratung() {
  const services = [
    {
      title: 'Unterhaltsreinigung',
      icon: 'cleaning_services',
      description: 'Sichern Sie die Werthaltung Ihrer Immobilien durch strukturierte Reinigungskonzepte. Wir unterstützen Sie bei der Implementierung messbarer Qualitätsstandards und effizienter Intervallplanungen.',
      features: [
        'Detaillierte Ist-Zustand Analyse',
        'Einführung von Leistungsverzeichnissen',
        'Regelmäßige Qualitätsaudits'
      ],
      imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMu2i4nwHPNF2VrxbLcDM9HZt-g9O7XGuMs4tv2jI4FKFCDtU2Iw5SfvbW_bueTFNX4N8OrXn8KLoXIHZgNnAJdg-mbSaz7DzE5Ni3hsvpAYhCmtf9hrD_S6mmrldscFLZpzt0-IRq7eq2qk6sEzYrQNAZiU-OGT7FCrKB4Qtvpkdz0wAATaifdsvwUlrj8l92duV08vYUWL8hMdBS_N94uj_7zouwAvyh0_jSQo3RpA_d4hZFmrIkLW8WkFdyvMfP27NzDDZ4KVc',
      imageAlt: 'Professional cleaning service',
      imagePosition: 'right' as const,
      backgroundColor: 'low' as const,
    },
    {
      title: 'Küche & Gastronomie',
      icon: 'restaurant',
      description: 'Optimierung von Prozessabläufen in der Gemeinschaftsverpflegung. Wir entwickeln Hygienekonzepte (HACCP), die nicht nur sicher, sondern auch wirtschaftlich rentabel sind.',
      features: [
        'HACCP-Konformitätsprüfungen',
        'Wirtschaftliche Speisenplanung',
        'Personalbedarfsrechnungen'
      ],
      imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEAHaF1fbsgM_SckJl9wYdFhdecz2JLM2mXVWRNZzGpr6kR0727tEywqr0hXWBeW6dG97ePzdzUZdmXjjEb6F0lAbglYtOMOnWa-NMSAgjwljQZMxstotQTXleLnXRPAEX4MJEX6Y-cDiIRG4Pbk5fyxS9XAIIYcSIJJ9791sHHBYwSGZfoQQsUIhxokG-Wi5JRhi1tpUMZZeNPBCBkXTBfw5H0-aDwHqs9nQN167FQeM9UURWHKksq0Ca5ur2v5FTpD3NAxugR_U',
      imageAlt: 'Commercial kitchen',
      imagePosition: 'left' as const,
      backgroundColor: 'lowest' as const,
    },
    {
      title: 'Wachdienst & Sicherheit',
      icon: 'shield',
      description: 'Sicherheitsprozesse auf dem Prüfstand. Wir analysieren Ihre aktuelle Sicherheitsinfrastruktur hinsichtlich Effektivität und Wirtschaftlichkeit zur Risikominimierung.',
      features: [
        'Gefährdungsbeurteilungen',
        'Effiziente Personalsteuerung',
        'Technik-Infrastruktur-Check'
      ],
      imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKo5Qqp-1ogXgPX_mixX6iNgMCJ-Rnx3mi79iY-Qb4Qqe016UNz9ONbJ9KdAldNn-dwGVLXKwtGGgonatZ-xWLvAZaD1yJnOBS2r4hpfufG-uA0j8RNe7E5PKstHdOypnDFaTc_QqXePjWrt7QveS3TnGe4efYUVIgX9Q6xp7Uq6w0wFj8EJF4bzDDJ6QgikAshoAhnL8lqczGIA0zcw4wj7Kjb6aWiNVVeM6t7zDTykDh91TsBWcyjwdbaidy2m6IHdO9fYywwgc',
      imageAlt: 'Security monitoring',
      imagePosition: 'right' as const,
      backgroundColor: 'low' as const,
    },
    {
      title: 'Finanzdienstleistungen',
      icon: 'payments',
      description: 'Fundierte Marktvergleiche und Beratung zu Beteiligungsmodellen. Wir helfen Ihnen, finanzielle Spielräume zu schaffen und Ihre Kostenstrukturen transparent zu gestalten.',
      features: [
        'Strategisches Benchmarking',
        'Mitarbeiterbeteiligungs-Modelle',
        'Kosten-Nutzen-Analysen'
      ],
      imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmDkR4nf8C4leWYGtATcVq7IcUKbebJmXP5-EbtWjO2O0kfdZEGsxd8JbmiTiWdj4b3BAVGvznYRR1csRcXTk4Z1P4FM_LBEvKQUZymkfo_bSlT5n4vOkLRYLyj7KpBoN7HaexrvdaiMcQOYFEZNeLLsT8-7zicn63G3qrBwtcLJfQo5mC8_kPChz-09UW5jJJmr7CrBBeB9puSGHnq71nHyhZvkn18AkKV7-dsSJUTFKFm5rEkXDNS_fQsVd0KnBY8f4UanKN3-w',
      imageAlt: 'Financial charts',
      imagePosition: 'left' as const,
      backgroundColor: 'lowest' as const,
    },
    {
      title: 'Hol- und Bringdienste',
      icon: 'local_shipping',
      description: 'Gezielte Neugliederung Ihrer internen Logistik. Wir optimieren Transportprozesse, um Wegezeiten zu verkürzen und die Effizienz Ihres Personals zu maximieren.',
      features: [
        'Analyse interner Logistikwege',
        'Reduktion unproduktiver Wegezeiten',
        'Infrastruktur-Check Fuhrpark'
      ],
      imageSrc: 'https://lh3.googleusercontent.com/aida/ADBb0ujJxqGR3SnGraCXKXWjaUlvfOGXV6ReRIlM_zcnbgTFIdCj0s4rOdyR6oXRL55sY9NRMR9KpVHWQdvAHXDwVrGTurdWpWAeCukghURYAAoOgzUEvEmf7FvDPkRH6JQDsbxgm_RT2Lil5LZBOIAodSHICp7C9KMRfF03wK3rUNodz_VanEVNePkBxu3cQZmcVXsBuvpYbDHg72AnzNmQvzHnGzOGbWKTHpXburKVTmfGb4zAKlIsPg_5NEU',
      imageAlt: 'Organized logistics and delivery van',
      imagePosition: 'right' as const,
      backgroundColor: 'low' as const,
      buttonText: 'Logistik-Check anfragen'
    }
  ];

  return (
    <main className="pt-32 pb-section-padding">
      {/* Hero Section */}
      <section className="max-w-container-max mx-auto px-gutter mb-section-padding">
        <div className="max-w-3xl">
          <span className="text-primary font-label-bold text-label-bold mb-4 block uppercase tracking-wider">
            Expertise & Effizienz
          </span>
          <h1 className="font-headline-xl text-headline-xl text-on-surface mb-6 leading-tight">
            Unsere Beratungsleistungen im Überblick
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Wir optimieren Ihre operativen Prozesse mit strategischem Weitblick.
            Entdecken Sie unsere spezialisierten Beratungsfelder für eine
            nachhaltige Unternehmensführung.
          </p>
        </div>
      </section>

      {/* Detailed Services Grid */}
      <div className="max-w-container-max mx-auto px-gutter space-y-stack-lg">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </main>
  );
}
