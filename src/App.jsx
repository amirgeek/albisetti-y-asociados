import './App.css'

const capabilities = [
  'Estrategia institucional',
  'Representación y posicionamiento',
  'Acompañamiento ejecutivo',
]

const sectors = [
  {
    title: 'Pesca',
    copy: 'Contextos productivos y regulatorios que exigen lectura precisa, continuidad y criterio.',
  },
  {
    title: 'Industria',
    copy: 'Estructura, operación y posicionamiento para organizaciones que no pueden improvisar su presencia.',
  },
  {
    title: 'Campo',
    copy: 'Visión estratégica para entornos vinculados al territorio, la producción y la decisión de largo plazo.',
  },
]

const principles = [
  {
    title: 'Claridad estratégica',
    copy: 'Una estructura de trabajo orientada a ordenar escenarios complejos y convertir contexto en dirección.',
  },
  {
    title: 'Presencia institucional',
    copy: 'La forma comunica tanto como el fondo. La consultora trabaja ambas dimensiones con el mismo estándar.',
  },
  {
    title: 'Relación de confianza',
    copy: 'Acompañamiento cercano, criterio estable y una lógica de intervención diseñada para sostener decisiones importantes.',
  },
]

export default function App() {
  return (
    <div className="pal-page">
      <div className="pal-grid" />
      <div className="pal-glow pal-glow--one" />
      <div className="pal-glow pal-glow--two" />

      <header className="pal-header">
        <a href="#top" className="pal-brand" aria-label="Albisetti y Asociados">
          <span className="pal-brand__mark">A</span>
          <span className="pal-brand__text">
            <strong>Albisetti y Asociados</strong>
            <em>Pesca · Industria · Campo</em>
          </span>
        </a>

        <nav className="pal-nav">
          <a href="#capacidades">Capacidades</a>
          <a href="#sectores">Sectores</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main id="top">
        <section className="pal-hero">
          <div className="pal-hero__copy">
            <p className="pal-kicker">Consultora estratégica</p>
            <h1>Dirección, representación y criterio institucional para escenarios que requieren precisión.</h1>
            <p className="pal-hero__lede">
              Albisetti y Asociados trabaja sobre contextos donde la claridad, la lectura política y la consistencia en la ejecución no son opcionales.
            </p>

            <div className="pal-actions">
              <a href="#contacto" className="pal-button pal-button--solid">
                Solicitar contacto
              </a>
              <a href="#capacidades" className="pal-button pal-button--ghost">
                Ver capacidades
              </a>
            </div>
          </div>

          <aside className="pal-hero__rail">
            <div className="pal-rail-card">
              <span>Áreas</span>
              <strong>Pesca, industria y campo</strong>
            </div>
            <div className="pal-rail-card">
              <span>Enfoque</span>
              <strong>Estrategia, representación y acompañamiento ejecutivo</strong>
            </div>
            <div className="pal-rail-card">
              <span>Estándar</span>
              <strong>Discreción, claridad y presencia institucional</strong>
            </div>
          </aside>
        </section>

        <section id="capacidades" className="pal-capabilities">
          <div className="pal-section-head">
            <p className="pal-kicker">Capacidades</p>
            <h2>Una estructura de trabajo enfocada en sostener decisiones, ordenar contexto y representar con claridad.</h2>
          </div>

          <div className="pal-capability-list">
            {capabilities.map((item) => (
              <article key={item} className="pal-capability-item">
                <span className="pal-capability-item__index" />
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="sectores" className="pal-sectors">
          <div className="pal-section-head pal-section-head--narrow">
            <p className="pal-kicker">Sectores</p>
            <h2>Tres entornos exigentes. Una misma lógica de intervención.</h2>
          </div>

          <div className="pal-sector-grid">
            {sectors.map((sector) => (
              <article key={sector.title} className="pal-sector-card">
                <h3>{sector.title}</h3>
                <p>{sector.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="pal-principles">
          <div className="pal-section-head pal-section-head--narrow">
            <p className="pal-kicker">Principios</p>
            <h2>Menos exposición. Más criterio.</h2>
          </div>

          <div className="pal-principles-grid">
            {principles.map((item) => (
              <article key={item.title} className="pal-principle-card">
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contacto" className="pal-contact">
          <div className="pal-contact__copy">
            <p className="pal-kicker">Contacto</p>
            <h2>Una firma seria necesita un punto de contacto a la misma altura.</h2>
          </div>

          <div className="pal-contact__actions">
            <a href="mailto:contacto@albisettiyasociados.com" className="pal-button pal-button--solid">
              contacto@albisettiyasociados.com
            </a>
            <a href="https://wa.me/5490000000000" className="pal-button pal-button--ghost">
              WhatsApp
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}
