import { Link } from 'react-router-dom';

export default function About() {
  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="relative py-section-padding overflow-hidden">
        <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 lg:grid-cols-12 gap-stack-lg items-center">
          <div className="lg:col-span-7 z-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label-bold text-label-bold mb-stack-md">
              Über uns
            </span>
            <h1 className="font-headline-xl text-headline-xl md:text-headline-xl text-on-surface mb-stack-md max-w-2xl">
              Praxisnahe Beratung mit <span className="text-primary">messbarem Mehrwert</span>.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg max-w-xl">
              Wir verstehen uns nicht nur als Berater, sondern als strategische
              Partner, die Theorie in handfeste Ergebnisse verwandeln. Unsere
              Mission ist Ihr nachhaltiger Erfolg in einer dynamischen
              Wirtschaftswelt.
            </p>
            <div className="flex flex-wrap gap-stack-md">
              <button className="bg-primary text-on-primary px-8 py-3 rounded-lg font-button text-button shadow-sm hover:shadow-md transition-all cursor-pointer">
                Unsere Geschichte
              </button>
              <Link to="/contact" className="border border-primary text-primary px-8 py-3 rounded-lg font-button text-button hover:bg-primary/5 transition-all cursor-pointer flex items-center">
                Kontakt aufnehmen
              </Link>
            </div>
          </div>
          
          <div className="lg:col-span-5 relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl relative z-10 border border-outline-variant">
              <img
                alt="Corporate Environment"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqWn4Ae2SQcCGi01GLfdg6ymEIPau4Uv3i2dziqWorUwpBSRx2ZNcWbMzlFv2VUSC5U0aG8qdd0GUUI4wAugV95D0gQgK1u_V_X54650yogbzJymxzeO56wGbCrtBXVpxlUM5Ck09FVCtuOPK3sy_egP6-OvaHq8Dz0jrG4igtM7qwfwK6LhSngfj2UpHLpvmvz5Hs6_Eb7-jh3Sl8WF2PI6uJggqDyhfnFNEORsWfyeBM9ebm6QvEAQ6Dtvuu9KnbKZ0oJu5uqf8"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -top-10 -left-10 w-40 h-40 border-2 border-primary/10 rounded-2xl rotate-12 -z-10"></div>
          </div>
        </div>
      </section>

      {/* Vision Section (Asymmetric Layout) */}
      <section className="py-section-padding bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <div className="h-64 rounded-xl overflow-hidden shadow-sm">
                    <img
                      alt="Workspace"
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvsH7Ab4SkiwbtTiUpafLDnhjzKmAMBSRYaxUUS8-Rtswr7Ue1UA3NM8dRQ1enM_9cBopha9OBRSEc_FN3pCExljVzj-jXziGh7DLQEcjhZiAYuPlETtds8XQwVXprPeT-aw1o8J8QFj5x2lul4xr1spA_TohQ-LiZBi6KZmO_4f7LdgSNdJ8gydsHjlU5yMNS_NZ-JbjUn1kZsY7w2ecIgy7hi1f2kbGcGUJRXbY6TI0naqX-2lJUJnhtra0UajTIds1W3z-q3cY"
                    />
                  </div>
                  <div className="bg-primary p-8 rounded-xl text-on-primary">
                    <div className="text-[40px] font-bold mb-2">15+</div>
                    <div className="font-label-bold text-label-bold uppercase tracking-wider opacity-80">
                      Jahre Erfahrung
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-surface-container-highest p-8 rounded-xl border border-outline-variant">
                    <div className="text-[40px] font-bold text-primary mb-2">350+</div>
                    <div className="font-label-bold text-label-bold uppercase tracking-wider text-on-surface-variant">
                      Projekte
                    </div>
                  </div>
                  <div className="h-80 rounded-xl overflow-hidden shadow-sm">
                    <img
                      alt="Workshop Session"
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuADJzyrnth8C6tOSXQEKZ1fYyMDYwnO2WZxk_fLtyyRbb2RVpDR5ikJkQIfk8Zqdo3rldxflJFMZtE-PN-4VrlTabTp_mbxH4lkl6VjpncXZCPO5jAsYPLEDxlfZuvYTta8DwmK2q2U6fZkowMVirR7cWkZURLNhegARZde-J5-Vy2FeHez6yUts9wk-nHnrzP-ytJE2fVsOIGerD1fNdBCqa7rj-fICJH3qtPB6R97VX_ernAxyrwu_uUj3Dvzt-_zhophm5clbPs"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-1/2 order-1 lg:order-2">
              <h2 className="font-headline-lg text-headline-lg text-on-surface mb-stack-md">
                Unsere Vision
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg leading-relaxed">
                Wir streben danach, die führende Kraft für mittelständische
                Unternehmen zu sein, die nicht nur Veränderung suchen, sondern
                echte Transformation erleben wollen. Unsere Vision ist eine
                Unternehmenslandschaft, in der Effizienz und Menschlichkeit Hand
                in Hand gehen.
              </p>
              <div className="space-y-stack-md">
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-primary">trending_up</span>
                  </div>
                  <div>
                    <h4 className="font-label-bold text-label-bold text-on-surface">Nachhaltiges Wachstum</h4>
                    <p className="text-on-surface-variant">
                      Strategien, die nicht nur heute wirken, sondern die Basis
                      für morgen bilden.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-primary">hub</span>
                  </div>
                  <div>
                    <h4 className="font-label-bold text-label-bold text-on-surface">Digitale Exzellenz</h4>
                    <p className="text-on-surface-variant">
                      Nutzung modernster Technologien zur Optimierung Ihrer
                      Kernprozesse.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section (Bento Grid) */}
      <section className="py-section-padding bg-surface">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="text-center mb-16">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">
              Unsere Werte
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Das Fundament unserer Arbeit bilden drei unumstößliche Prinzipien,
              die unser tägliches Handeln leiten.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-lg">
            {/* Integrity */}
            <div className="group bg-white border border-outline-variant p-10 rounded-xl hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-surface-container-low rounded-lg flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-300">
                <span className="material-symbols-outlined text-[32px] text-primary group-hover:text-on-primary">verified_user</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-4">Integrität</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Ehrlichkeit ist die Basis für Vertrauen. Wir kommunizieren
                transparent, auch wenn die Wahrheit unbequem ist, um echte
                Fortschritte zu ermöglichen.
              </p>
            </div>
            {/* Quality */}
            <div className="group bg-white border border-outline-variant p-10 rounded-xl hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-surface-container-low rounded-lg flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-300">
                <span className="material-symbols-outlined text-[32px] text-primary group-hover:text-on-primary">workspace_premium</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-4">Qualität</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Exzellenz ist unser Standard. Jede Analyse und jede
                Handlungsempfehlung wird durch höchste methodische Sorgfalt und
                Marktexpertise gestützt.
              </p>
            </div>
            {/* Efficiency */}
            <div className="group bg-white border border-outline-variant p-10 rounded-xl hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-surface-container-low rounded-lg flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-300">
                <span className="material-symbols-outlined text-[32px] text-primary group-hover:text-on-primary">bolt</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-4">Effizienz</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Zeit ist Ihre wertvollste Ressource. Wir fokussieren uns auf
                Lösungen, die schnell implementiert werden können und sofortige
                Wirkung zeigen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-section-padding bg-surface-container-lowest">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-stack-md">
            <div className="max-w-xl">
              <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">
                Das Team hinter prosoft
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Ein Zusammenschluss aus erfahrenen Strategen, kreativen Köpfen
                und technischen Experten.
              </p>
            </div>
            <button className="font-button text-button text-primary border-b border-primary hover:pb-1 transition-all cursor-pointer">
              Alle Berater ansehen
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-stack-lg">
            {/* Team Member 1 */}
            <div className="group">
              <div className="aspect-[3/4] bg-surface-container rounded-xl mb-4 overflow-hidden relative">
                <img
                  alt="Dr. Michael Schmidt"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNIxQDERHhG4aF5dRu8vcm-umm5g2Hghpb0PhPY1IGebjI1Y4BMaXu4Ete6DJ1xIoopeMRLkZ25cocWu8TVq6b58PITelDOuaoJBTRqZ6oaAcw5AMJ70bZpGdLrA80cdjpxO6uwHdkFqUykn-pLnA9CnmncypWK5lq4mxvkZcNIRpjk96Cx-eH8EHk1uK-09udILtridMW-HxBBohkgLvowesUZqCrUQdmJeijB2l31U-7MvCuyPdCUsmHNSo5HdSxxIGdvq8rOTo"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="flex space-x-4 text-white">
                    <span className="material-symbols-outlined cursor-pointer hover:scale-110">link</span>
                    <span className="material-symbols-outlined cursor-pointer hover:scale-110">mail</span>
                  </div>
                </div>
              </div>
              <h4 className="font-headline-md text-[20px] text-on-surface">Dr. Michael Schmidt</h4>
              <p className="text-on-surface-variant font-label-bold text-label-bold">Managing Partner</p>
            </div>
            {/* Team Member 2 */}
            <div className="group">
              <div className="aspect-[3/4] bg-surface-container rounded-xl mb-4 overflow-hidden relative">
                <img
                  alt="Elena Weber"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvjQrMYOYJQzwSQCNhHYIyJsuDji3MX-cGvW4RDrShPomhA5xZzu4OH3AiybA8zRYNT4qWxK7bALpdPUXmww_LXdi_RWKTqK7a-EojDi2CWmjf5vX7SVzCLyZI9U7N26OqwkEyl7cBjUab3dTxpaOHEp2AFEKdxlAeAAfNZVqWyAO1RBtwi16wK8laxSbli-GDvupGNBb36saXo4sHkoksggAUG9AsxmaSxLwgllg4Y7O7sjAjys5r__zrStq_NgrgFj_VPhyDJKk"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="flex space-x-4 text-white">
                    <span className="material-symbols-outlined cursor-pointer hover:scale-110">link</span>
                    <span className="material-symbols-outlined cursor-pointer hover:scale-110">mail</span>
                  </div>
                </div>
              </div>
              <h4 className="font-headline-md text-[20px] text-on-surface">Elena Weber</h4>
              <p className="text-on-surface-variant font-label-bold text-label-bold">Senior Strategy Consultant</p>
            </div>
            {/* Team Member 3 */}
            <div className="group">
              <div className="aspect-[3/4] bg-surface-container rounded-xl mb-4 overflow-hidden relative">
                <img
                  alt="Thomas Lang"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB91RQBSQVMmOvo0B72LQ9gPjchIqH9sMobY_Xwm-NxU9fMectszD1g08U9CQ5ZwCVaXki4wRxkLDrDtbq4Qu-jwsARTmKIa9B_BamgA-3vqQnXG81CA5zXXfeAys8BTsPi7nAX3a2SuaVJ_gUX0VfxygFK98UVPLL33AISlEE_GoRCH7tW8mH2ASSLdWCplDGm5p4bGQ0wvhTUkarw-Y_tOl8HPnsoekSGJLbYPeMK9lysLsLmSjcXDJgGtXqdjr2w3Ybew3FKyiE"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="flex space-x-4 text-white">
                    <span className="material-symbols-outlined cursor-pointer hover:scale-110">link</span>
                    <span className="material-symbols-outlined cursor-pointer hover:scale-110">mail</span>
                  </div>
                </div>
              </div>
              <h4 className="font-headline-md text-[20px] text-on-surface">Thomas Lang</h4>
              <p className="text-on-surface-variant font-label-bold text-label-bold">Head of Digital Transformation</p>
            </div>
            {/* Team Member 4 */}
            <div className="group">
              <div className="aspect-[3/4] bg-surface-container rounded-xl mb-4 overflow-hidden relative">
                <img
                  alt="Sarah Fischer"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_PZPmD-_FsB1r2HT8JR93BI3Q6Q5htgQIZ8EXdEtHt-Wv9dAKSkFh_oId0HQsQ0KCG7tVoy1u_t8Q2GBi4a5C9MCNhvXFwyBqaMwqBJ0BkkYPO4zJhecKdlp0HpHQu8ACmxKpWFBOxe5mZ_igAeQrI3dyDn7wjqxEtzuQjt66lszU1ccphEQpOIcC51juagB2Hwji-yHiKbcsHEKdcNQbH8N6vOU3SKXk7b5E3BBnBTTlckRxVBjNwhRg9rHRvMXCYc8RVr-QltU"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="flex space-x-4 text-white">
                    <span className="material-symbols-outlined cursor-pointer hover:scale-110">link</span>
                    <span className="material-symbols-outlined cursor-pointer hover:scale-110">mail</span>
                  </div>
                </div>
              </div>
              <h4 className="font-headline-md text-[20px] text-on-surface">Sarah Fischer</h4>
              <p className="text-on-surface-variant font-label-bold text-label-bold">Operations Director</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-section-padding">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="bg-primary-container rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
            {/* Atmospheric Micro-interaction elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[80%] bg-white rounded-full blur-[120px]"></div>
              <div className="absolute bottom-[-20%] left-[-10%] w-[30%] h-[60%] bg-on-primary-container rounded-full blur-[100px]"></div>
            </div>
            <div className="relative z-10">
              <h2 className="font-headline-xl text-headline-xl text-on-primary-container mb-stack-md">
                Bereit für Ihren nächsten Schritt?
              </h2>
              <p className="font-body-lg text-body-lg text-on-primary-container/80 max-w-2xl mx-auto mb-stack-lg">
                Lassen Sie uns gemeinsam herausfinden, wie wir Ihr Unternehmen
                auf das nächste Level heben können.
              </p>
              <Link to="/contact" className="inline-block bg-white text-primary px-10 py-4 rounded-lg font-button text-button shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95 cursor-pointer">
                Kostenloses Erstgespräch buchen
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
