import './Experience.css'

const experiences = [
    {
        company: 'Plexus Tech',
        role: 'Desarrollo Full Stack',
        period: 'Septiembre 2025 – Octubre 2025',
        description:
        'Participación en el desarrollo de una aplicación web para la gestión de citas médicas.',
        technologies: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'SQL', 'Docker', 'Git'],
    },
    {
        company: 'Accenture',
        role: 'Desarrollo de aplicaciones iOS',
        period: 'Octubre 2023 – Diciembre 2023',
        description:
        'Trabajo con Swift y patrón MVC, siguiendo una metodología de trabajo ágil.',
        technologies: ['Swift', 'MVC', 'Scrum'],
    },
    {
        company: 'EOS Spain',
        role: 'Desarrollo Full Stack',
        period: 'Abril 2022 – Junio 2022',
        description:
        'Participación en tareas de desarrollo web utilizando tecnologías frontend y backend.',
        technologies: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'Oracle', 'SQL'],
    },
    {
        company: 'Informática Oleiros',
        role: 'Soporte y mantenimiento informático',
        period: 'Mayo 2020 – Agosto 2020',
        description:
        'Montaje de equipos, mantenimiento informático, diagnóstico y reparación de hardware.',
        technologies: ['Hardware', 'Mantenimiento', 'Soporte informático'],
    },
]

const education = [
    {
        institution: 'KeepCoding',
        title: 'Bootcamp Full Stack',
        period: 'Septiembre 2025 – Mayo 2026',
        detail: 'Certificado obtenido en agosto de 2026.',
    },
    {
    institution: 'EFBS – Escuela de Finanzas Business School',
    title: 'IFCD0211 – Desarrollo de aplicaciones con tecnologías web',
    period: 'Mayo 2025 – Octubre 2025',
    detail: 'Formación especializada en desarrollo web con PHP.',
    },
    {
        institution: 'Chios Formación',
        title: 'CFGS Desarrollo de Aplicaciones Web',
        period: 'Septiembre 2022 – Diciembre 2023',
        detail: '',
    },
    {
        institution: 'Aula Nosa',
        title: 'CFGS Desarrollo de Aplicaciones Multiplataforma',
        period: 'Septiembre 2020 – Junio 2022',
        detail: '',
    },
    {
        institution: 'Aula Nosa',
        title: 'CFGM Sistemas Microinformáticos y Redes',
        period: 'Septiembre 2018 – Junio 2020',
        detail: '',
    },
]

function Experience() {
    return (
        <section className="experience section" id="trayectoria">
        <div className="container">
            <div className="experience__header">
            <span className="eyebrow">04 / Trayectoria</span>

            <h2 className="section-title">
                Mi trayectoria <span>profesional.</span>
            </h2>

            <p className="experience__intro">
                Mi recorrido formativo y profesional en el ámbito de la
                informática y el desarrollo de aplicaciones.
            </p>
            </div>

            <div className="experience__columns">
            <div className="experience__column">
                <h3 className="experience__column-title">
                Experiencia profesional
                </h3>

                <div className="experience__timeline">
                {experiences.map((item) => (
                    <article className="timeline-item" key={item.company}>
                    <span className="timeline-item__dot" aria-hidden="true" />

                    <div className="timeline-item__content">
                        <span className="timeline-item__period">
                        {item.period}
                        </span>

                        <h4>{item.role}</h4>
                        <h5>{item.company}</h5>

                        <p>{item.description}</p>

                        <ul className="timeline-item__tags">
                        {item.technologies.map((technology) => (
                            <li key={technology}>{technology}</li>
                        ))}
                        </ul>
                    </div>
                    </article>
                ))}
                </div>
            </div>

            <div className="experience__column">
                <h3 className="experience__column-title">Formación académica</h3>

                <div className="experience__timeline">
                {education.map((item) => (
                    <article className="timeline-item" key={item.title}>
                    <span className="timeline-item__dot" aria-hidden="true" />

                    <div className="timeline-item__content">
                        <span className="timeline-item__period">
                        {item.period}
                        </span>

                        <h4>{item.title}</h4>
                        <h5>{item.institution}</h5>

                        {item.detail && <p>{item.detail}</p>}
                    </div>
                    </article>
                ))}
                </div>
            </div>
            </div>
        </div>
        </section>
    )
}

export default Experience