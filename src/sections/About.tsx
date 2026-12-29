import './About.css'

function About() {
    return (
        <section className="about section" id="sobre-mi">
        <div className="container">
            <div className="about__header">
            <span className="eyebrow">01 / Sobre mí</span>
            <h2 className="section-title">
                Un poco sobre <span>mí.</span>
            </h2>
            </div>

            <div className="about__content">
            <div className="about__text">
                <p>
                Soy desarrollador Full Stack Junior, con formación en Desarrollo
                de Aplicaciones Multiplataforma y Desarrollo de Aplicaciones Web.
                Me interesa la programación y el desarrollo de soluciones que
                combinen funcionalidad, diseño y una buena experiencia de usuario.
                </p>

                <p>
                A lo largo de mi formación y experiencia profesional he trabajado
                con diferentes tecnologías y herramientas del desarrollo web.
                He participado en proyectos utilizando Java, Spring Boot,
                Angular, TypeScript y bases de datos SQL, además de adquirir
                experiencia con Swift durante mi etapa en Accenture.
                </p>

                <p>
                También he seguido ampliando mis conocimientos mediante
                formación especializada y proyectos propios. He trabajado con
                React, Node.js, Express y PostgreSQL, aplicando estos
                conocimientos al desarrollo de aplicaciones Full Stack como
                InkFlow y ASCEND, esta última actualmente en desarrollo.
                </p>

                <p>
                Me considero una persona con ganas de aprender, mejorar y
                afrontar nuevos retos profesionales. Mi objetivo es seguir
                creciendo como desarrollador, ganar experiencia en proyectos
                reales y aportar mis conocimientos, compromiso y capacidad de
                adaptación a un equipo de trabajo.
                </p>
            </div>

            <div className="about__highlights">
                <article className="about__card">
                <span className="about__card-icon" aria-hidden="true">
                    01
                </span>
                <h3>Formación</h3>
                <p>
                    Formación en desarrollo de aplicaciones web y tecnologías
                    Full Stack.
                </p>
                </article>

                <article className="about__card">
                <span className="about__card-icon" aria-hidden="true">
                    02
                </span>
                <h3>Experiencia</h3>
                <p>
                    Experiencia práctica en proyectos de desarrollo y entornos
                    profesionales.
                </p>
                </article>

                <article className="about__card">
                <span className="about__card-icon" aria-hidden="true">
                    03
                </span>
                <h3>Proyectos personales</h3>
                <p>
                    Desarrollo de aplicaciones propias para poner en práctica
                    conocimientos y aprender nuevas tecnologías.
                </p>
                </article>
            </div>
            </div>
        </div>
        </section>
    )
}

export default About
