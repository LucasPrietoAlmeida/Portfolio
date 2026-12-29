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
                <article className="project-card" key={project.title}>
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

                <div className="project-card__content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <a
                    className="project-card__link"
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    >
                    Ver proyecto
                    <span aria-hidden="true">↗</span>
                    </a>
                </div>
                </article>
            ))}
            </div>
        </div>
        </section>
    )
}

export default Projects