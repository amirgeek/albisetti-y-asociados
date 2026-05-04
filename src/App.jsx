import './App.css'

const sectors = ['Pesca', 'Industria', 'Campo']

const offers = [
  {
    title: 'Estrategia y posicionamiento',
    copy: 'Decisiones, narrativa institucional y dirección con lectura real del contexto.',
  },
  {
    title: 'Gestión y acompañamiento',
    copy: 'Procesos, representación y seguimiento cercano para etapas que exigen criterio.',
  },
  {
    title: 'Consultoría a medida',
    copy: 'Intervenciones diseñadas según sector, objetivo y nivel de exposición.',
  },
]

const principles = [
  'Discreción',
  'Criterio',
  'Presencia',
  'Ejecución',
]

export default function App() {
  return (
    <div className="lux-page">
      <div className="lux-noise" />
      <div className="lux-aura lux-aura--one" />
      <div className="lux-aura lux-aura--two" />

      <header className="lux-header">
        <a href="#top" className="lux-brand">
          <span className="lux-brand__mark">A</span>
          <span>
            <strong>Albisetti y Asociados</strong>
            <em>Pesca · Industria · Campo</em>
          </span>
        </a>

        <nav className="lux-nav">
          <a href="#enfoque">Enfoque</a>
          <a href="#sectores">Sectores</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero__copy">
            <p className="eyebrow">Consultora boutique · identidad editorial</p>
            <h1>
              Una firma premium para decisiones que no admiten una presencia genérica.
            </h1>
            <p className="hero__lede">
              Albisetti y Asociados articula estrategia, representación y criterio institucional con una estética sobria, costosa y precisa.
            </p>

            <div className="hero__actions">
              <a href="#contacto" className="button button--solid">Solicitar contacto</a>
              <a href="#enfoque" className="button button--ghost">Explorar propuesta</a>
            </div>

            <ul className="hero__tags" aria-label="Sectores principales">
              {sectors.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="hero__visual">
            <figure className="art-card art-card--tall">
              <img src="/editorial-wave.svg" alt="Composición editorial institucional" />
            </figure>
            <figure className="art-card art-card--small">
              <img src="/editorial-columns.svg" alt="Composición editorial estructural" />
            </figure>
          </div>
        </section>

        <section id="enfoque" className="statement">
          <div className="statement__lead">
            <p className="eyebrow">Enfoque</p>
            <h2>No se trata de verse serios. Se trata de sostener una forma de trabajar.</h2>
          </div>

          <div className="statement__body">
            <p>
              La propuesta de Albisetti y Asociados combina claridad estratégica, relación cercana y un estándar visual e institucional pensado para inspirar confianza desde el primer contacto.
            </p>
            <ul className="principles">
              {principles.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="offers">
          {offers.map((item) => (
            <article key={item.title} className="offer-card">
              <p className="offer-card__kicker">Servicio</p>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </section>

        <section id="sectores" className="sectors-band">
          <div className="sectors-band__intro">
            <p className="eyebrow">Sectores</p>
            <h2>Tres entornos exigentes. Una misma lógica de fondo.</h2>
          </div>

          <div className="sector-rail">
            {sectors.map((sector) => (
              <article key={sector} className="sector-chip">
                <span>{sector}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="contacto" className="contact-block">
          <div className="contact-block__copy">
            <p className="eyebrow">Contacto</p>
            <h2>Una presencia premium también necesita un punto de entrada a la altura.</h2>
          </div>

          <div className="contact-block__actions">
            <a href="mailto:contacto@albisettiyasociados.com" className="button button--solid">
              contacto@albisettiyasociados.com
            </a>
            <a href="https://wa.me/5490000000000" className="button button--ghost">
              WhatsApp
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}
