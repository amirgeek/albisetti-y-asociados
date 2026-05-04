import './App.css'

const sectors = [
  {
    name: 'Pesca',
    description:
      'Acompañamiento estratégico y técnico para operaciones que necesitan lectura territorial, criterio y ejecución seria.',
  },
  {
    name: 'Industria',
    description:
      'Procesos, gestión y desarrollo con una mirada clara sobre estructura, operación y crecimiento sostenible.',
  },
  {
    name: 'Campo',
    description:
      'Visión integral para negocios vinculados al territorio, la producción y la toma de decisiones de largo plazo.',
  },
]

const services = [
  'Asesoramiento estratégico',
  'Desarrollo y posicionamiento institucional',
  'Acompañamiento en procesos y gestión',
  'Construcción de relaciones y representación',
  'Comunicación corporativa y de marca',
  'Consultoría a medida según contexto y sector',
]

const principles = [
  {
    title: 'Criterio antes que ruido',
    copy: 'Una consultora que prioriza claridad, lectura del contexto y decisiones bien fundamentadas por encima de la grandilocuencia.',
  },
  {
    title: 'Relación cercana, estándar alto',
    copy: 'Trabajo personalizado, seguimiento real y una forma de vincularse que combina sobriedad, presencia y confianza.',
  },
  {
    title: 'Una identidad con peso institucional',
    copy: 'La marca no busca parecer moderna porque sí: busca transmitir solidez, oficio y consistencia en cada punto de contacto.',
  },
]

export default function App() {
  return (
    <div className="page-shell">
      <div className="page-aura page-aura--navy" />
      <div className="page-aura page-aura--bronze" />
      <div className="page-grid" />

      <header className="site-header">
        <div className="brand-lockup">
          <div className="brand-mark">A</div>
          <div>
            <p className="brand-name">Albisetti y Asociados</p>
            <p className="brand-meta">Pesca · Industria · Campo</p>
          </div>
        </div>

        <a href="#contacto" className="header-cta">
          Contacto
        </a>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">Consultora · Propuesta 2026</p>
            <h1>
              Una presencia <span>sobria, editorial</span> y preparada para acompañar decisiones importantes.
            </h1>
            <p className="hero-text">
              Albisetti y Asociados articula estrategia, criterio y acompañamiento profesional para organizaciones y proyectos vinculados a pesca, industria y campo.
            </p>

            <div className="hero-actions">
              <a href="#contacto" className="button button--primary">
                Solicitar una consulta
              </a>
              <a href="#servicios" className="button button--ghost">
                Ver servicios
              </a>
            </div>
          </div>

          <aside className="hero-panel">
            <div className="panel-topline">Sistema de trabajo</div>
            <div className="panel-divider" />
            <div className="panel-block">
              <span>Enfoque</span>
              <strong>Consultoría estratégica y acompañamiento a medida</strong>
            </div>
            <div className="panel-block">
              <span>Sectores</span>
              <strong>Pesca · Industria · Campo</strong>
            </div>
            <div className="panel-block">
              <span>Tono</span>
              <strong>Institucional, cálido y editorial</strong>
            </div>
          </aside>
        </section>

        <section className="intro-section">
          <div className="section-heading">
            <p className="eyebrow">Quiénes son</p>
            <h2>Una consultora que construye confianza desde la forma y desde el fondo.</h2>
          </div>

          <div className="intro-layout">
            <p className="intro-lead">
              La propuesta de Albisetti y Asociados no se apoya en promesas vacías ni en una estética corporativa genérica. Se apoya en una manera de trabajar: cercana, seria, clara y con lectura real de cada contexto.
            </p>

            <div className="intro-note">
              <p>
                El nuevo lenguaje visual toma esa lógica y la traduce en una presencia más sólida: fondos profundos, acentos bronce, tipografía con autoridad y una composición pensada para transmitir criterio antes que artificio.
              </p>
            </div>
          </div>
        </section>

        <section id="servicios" className="services-section">
          <div className="section-heading section-heading--compact">
            <p className="eyebrow">Servicios</p>
            <h2>Un marco de trabajo flexible para necesidades distintas, con el mismo estándar de fondo.</h2>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article key={service} className="service-item">
                <span className="service-index">•</span>
                <p>{service}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="sectors-section">
          <div className="section-heading section-heading--compact">
            <p className="eyebrow">Sectores</p>
            <h2>Tres entornos distintos. Una misma forma de leer, ordenar y acompañar.</h2>
          </div>

          <div className="sector-cards">
            {sectors.map((sector) => (
              <article key={sector.name} className="sector-card">
                <p className="sector-name">{sector.name}</p>
                <p className="sector-description">{sector.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="principles-section">
          <div className="section-heading section-heading--compact">
            <p className="eyebrow">Diferenciales</p>
            <h2>La diferencia no está en decir más. Está en sostener mejor.</h2>
          </div>

          <div className="principles-list">
            {principles.map((item) => (
              <article key={item.title} className="principle-item">
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contacto" className="contact-section">
          <div className="contact-card">
            <div>
              <p className="eyebrow">Contacto</p>
              <h2>Si querés presentar la consultora con una presencia más sólida, este es un buen punto de partida.</h2>
            </div>

            <div className="contact-actions">
              <a href="mailto:contacto@albisettiyasociados.com" className="button button--primary">
                contacto@albisettiyasociados.com
              </a>
              <a href="https://wa.me/5490000000000" className="button button--ghost">
                WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
