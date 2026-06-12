import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1200);
  };

  return (
    <main className="pt-[100px]">
      {/* Hero Section */}
      <section className="max-w-container-max mx-auto px-gutter py-section-padding">
        <div className="max-w-3xl">
          <h1 className="font-headline-xl text-headline-xl mb-stack-md text-on-surface">
            Kontaktieren Sie uns
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg">
            Haben Sie Fragen zu unseren Beratungsleistungen oder möchten Sie ein
            Projekt besprechen? Wir freuen uns darauf, von Ihnen zu hören und
            gemeinsam Lösungen zu entwickeln.
          </p>
        </div>
      </section>

      {/* Main Contact Canvas: Bento Grid Layout */}
      <section className="max-w-container-max mx-auto px-gutter pb-section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          
          {/* Contact Form Card (Left Column) */}
          <div className="lg:col-span-7 bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow duration-300">
            <form className="space-y-stack-lg" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
                <div className="space-y-2">
                  <label className="font-label-bold text-label-bold text-on-surface" htmlFor="name">Name</label>
                  <input
                    className="w-full px-4 py-3 rounded border border-outline-variant bg-surface-bright text-on-surface placeholder:text-outline font-body-md form-input-focus transition-all"
                    id="name"
                    placeholder="Ihr Vor- und Nachname"
                    type="text"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-label-bold text-label-bold text-on-surface" htmlFor="email">E-Mail</label>
                  <input
                    className="w-full px-4 py-3 rounded border border-outline-variant bg-surface-bright text-on-surface placeholder:text-outline font-body-md form-input-focus transition-all"
                    id="email"
                    placeholder="ihre.mail@beispiel.de"
                    type="email"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="font-label-bold text-label-bold text-on-surface" htmlFor="message">Nachricht</label>
                <textarea
                  className="w-full px-4 py-3 rounded border border-outline-variant bg-surface-bright text-on-surface placeholder:text-outline font-body-md form-input-focus transition-all"
                  id="message"
                  placeholder="Wie können wir Ihnen helfen?"
                  rows={5}
                  required
                ></textarea>
              </div>
              <button
                className={`px-stack-lg py-4 rounded-lg font-button text-button w-full md:w-auto transition-all cursor-pointer ${
                  status === 'success' ? 'bg-green-600 text-white hover:opacity-100' : 'bg-primary text-on-primary hover:opacity-95 active:scale-95'
                }`}
                type="submit"
                disabled={status !== 'idle'}
              >
                {status === 'submitting' && 'Wird gesendet...'}
                {status === 'success' && 'Erfolgreich gesendet!'}
                {status === 'idle' && 'Nachricht senden'}
              </button>
            </form>
          </div>

          {/* Contact Details & Map (Right Column) */}
          <div className="lg:col-span-5 flex flex-col gap-gutter">
            {/* Details Card */}
            <div className="bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant shadow-sm flex flex-col gap-stack-lg">
              <div className="flex items-start gap-4">
                <div className="bg-primary-fixed p-3 rounded-lg text-primary">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <div>
                  <p className="font-label-bold text-label-bold text-outline uppercase tracking-wider">E-Mail</p>
                  <a className="font-headline-md text-headline-md text-on-surface hover:text-primary transition-colors" href="mailto:jonas.kuenne@prosoft-hannover.de">
                    jonas.kuenne@prosoft-hannover.de
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary-fixed p-3 rounded-lg text-primary">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div>
                  <p className="font-label-bold text-label-bold text-outline uppercase tracking-wider">Telefon</p>
                  <a className="font-headline-md text-headline-md text-on-surface hover:text-primary transition-colors" href="tel:+49511628136">
                    +49 (0) 511 62 81 36
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary-fixed p-3 rounded-lg text-primary">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <p className="font-label-bold text-label-bold text-outline uppercase tracking-wider">Adresse</p>
                  <p className="font-headline-md text-headline-md text-on-surface">Hannover, Deutschland</p>
                </div>
              </div>
            </div>

            {/* Map Integration Component */}
            <div className="relative overflow-hidden rounded-xl border border-outline-variant h-full min-h-[300px] group shadow-sm">
              <img
                alt="Map of Hannover"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxXbGShV5obMEAOE8JNdotX9aGbolXrAZXXZngcgQWgz6wIF3pkPh67jXX1HhLccnUXMqS5i2gQGAvT2XOH8BhNBCjftJLuDyZohnacsqitoNgr5MgD3wpuEiG9HHp-RC5GkFdqYJYdIdoYnV2dG94s-BsZwAFzc4JP6Hc35U-pgGQVnYiMkAVXkR8FnebzsbWXe-wi_AMjZw70YcRiVyeWjHn1BIm_agzys6jRBZCqc-NlQ8MfsZ--4TGZzguTBv-yGKT4QXLIU0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/40 to-transparent pointer-events-none"></div>
              <div className="absolute bottom-4 left-4 bg-surface-container-lowest/90 backdrop-blur-sm px-4 py-2 rounded-lg border border-outline-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>pin_drop</span>
                <span className="font-label-bold text-label-bold text-on-surface">Zentrale Hannover</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter or CTA Section */}
      <section className="bg-surface-container py-section-padding">
        <div className="max-w-container-max mx-auto px-gutter text-center">
          <h2 className="font-headline-lg text-headline-lg mb-stack-md text-on-surface">
            Bereit für den nächsten Schritt?
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto mb-stack-lg">
            Lassen Sie uns gemeinsam herausfinden, wie prosoft-Beratung Ihr
            Unternehmen unterstützen kann.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-primary text-on-primary px-8 py-3 rounded-lg font-button text-button hover:opacity-90 transition-all cursor-pointer">
              Beratung anfordern
            </button>
            <Link to="/beratung" className="border border-primary text-primary px-8 py-3 rounded-lg font-button text-button hover:bg-primary-container/10 transition-all cursor-pointer flex items-center justify-center">
              Leistungen ansehen
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
