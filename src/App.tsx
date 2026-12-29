import Navbar from './components/Navbar'
import About from './sections/About'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Contact from './sections/Contact'
import './App.css'

function App() {
  const mainTechnologies = [
    'React',
    'Angular',
    'TypeScript',
    'Java',
    'Spring Boot',
    'Node.js',
  ]

  return (
    <>
      <Navbar />

      <main>
        <section className="hero container" id="inicio">
          <div className="hero__content">
            <span className="eyebrow">Desarrollador web · A Coruña</span>

            <h1>
              Lucas Prieto
              <span>Almeida.</span>
            </h1>

            <h2>Desarrollador Full Stack Junior</h2>

            <p className="hero__description">
              Desarrollador Full Stack Junior con formación y experiencia
              práctica en desarrollo de aplicaciones web. Trabajo con
              tecnologías frontend y backend, creando interfaces y
              desarrollando servicios y APIs REST.
            </p>

            <ul className="hero__stack" aria-label="Tecnologías principales">
              {mainTechnologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>

            <div className="hero__actions">
              <a className="button button--primary" href="#proyectos">
                Ver proyectos
                <span aria-hidden="true">↗</span>
              </a>

              <a className="button button--secondary" href="#contacto">
                Contactar
              </a>
            </div>

            <div className="hero__socials">
              <a
                href="https://github.com/LucasPrietoAlmeida"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://linkedin.com/in/lucasprietoalmeida-fullstack/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero__visual" aria-hidden="true">
            <div className="hero__visual-glow" />

            <div className="hero__visual-card">
              <span className="hero__visual-label">FULL STACK</span>
              <div className="hero__visual-symbol">{'{ }'}</div>
              <div className="hero__visual-line" />
              <span className="hero__visual-caption">
                Building for the web.
              </span>
            </div>

            <div className="hero__visual-orbit hero__visual-orbit--one" />
            <div className="hero__visual-orbit hero__visual-orbit--two" />
          </div>
        </section>

        <About />

        <Projects />

        <Skills />

        <Experience />

        <Contact />
      </main>
    </>
  )
}

export default App
