import './Projects.css'

const projects = [
    {
        title: 'Tic Tac Toe',
        description:
            'Juego clásico de tres en raya, desarrollado como proyecto web personal.',
        image: '/images/TicTacToe.jpg',
        imageAlt: 'Captura del proyecto Tic Tac Toe',
        demoUrl: 'https://tictactoe-lucasprietoalmeida.vercel.app/',
    },
    {
        title: 'Pomodoro',
        description:
            'Temporizador diseñado para organizar sesiones de trabajo y descanso mediante la técnica Pomodoro.',
        image: '/images/Pomodoro.jpg',
        imageAlt: 'Captura del proyecto Pomodoro',
        demoUrl: 'https://timer-pomodoro-lucasprietoalmeida.vercel.app/',
    },
    {
        title: 'InkFlow',
        description:
            'Plataforma de blogging Full Stack desarrollada con React, TypeScript, Node.js, Express, PostgreSQL y Prisma.',
        status: 'En desarrollo',
        initials: 'IF',
    },
    {
        title: 'ASCEND',
        description:
            'Aplicación de desarrollo personal con objetivos, hábitos y mecánicas RPG.',
        status: 'Próximamente',
        initials: 'A',
    },
]

function Projects() {
    return (
        <section className="projects section" id="proyectos">
            <div className="container">
                <div className="projects__header">
                    <span className="eyebrow">02 / Proyectos</span>
                    <h2 className="section-title">
                        Algunos de mis <span>proyectos.</span>
                    </h2>
                    <p className="projects__intro">
                        Una selección de proyectos personales en los que he puesto en
                        práctica mis conocimientos de desarrollo web.
                    </p>
                </div>

                <div className="projects__grid">
                    {projects.map((project) => (
                        <article
                            className={`project-card${project.status ? ' project-card--upcoming' : ''}`}
                            key={project.title}
                        >
                            {project.image && project.demoUrl ? (
                                <a
                                    className="project-card__image-link"
                                    href={project.demoUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`Abrir demo de ${project.title}`}
                                >
                                    <img
                                        className="project-card__image"
                                        src={project.image}
                                        alt={project.imageAlt}
                                        loading="lazy"
                                    />
                                </a>
                            ) : (
                                <div
                                    className="project-card__placeholder"
                                    aria-hidden="true"
                                >
                                    <span>{project.initials}</span>
                                </div>
                            )}

                            <div className="project-card__content">
                                <div className="project-card__title-row">
                                    <h3>{project.title}</h3>
                                    {project.status && (
                                        <span className="project-card__status">
                                            {project.status}
                                        </span>
                                    )}
                                </div>

                                <p>{project.description}</p>

                                {project.demoUrl && (
                                    <a
                                        className="project-card__link"
                                        href={project.demoUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Ver proyecto
                                        <span aria-hidden="true">↗</span>
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects