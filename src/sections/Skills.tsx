import './Skills.css'

const skillGroups = [
    {
        number: '01',
        title: 'Frontend',
        description: 'Desarrollo de interfaces web.',
        technologies: [
        'React',
        'Angular',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        ],
    },
    {
        number: '02',
        title: 'Backend',
        description: 'Lógica de servidor y servicios web.',
        technologies: ['Node.js', 'Express', 'Java', 'Spring Boot'],
    },
    {
        number: '03',
        title: 'Bases de datos',
        description: 'Gestión de datos y persistencia.',
        technologies: ['PostgreSQL', 'Oracle', 'SQL', 'Prisma ORM'],
    },
    {
        number: '04',
        title: 'Herramientas',
        description: 'Herramientas de desarrollo y trabajo.',
        technologies: ['Git', 'GitHub', 'Docker', 'Postman', 'Vercel'],
    },
]

function Skills() {
    return (
        <section className="skills section" id="tecnologias">
        <div className="container">
            <div className="skills__header">
            <span className="eyebrow">03 / Tecnologías</span>

            <h2 className="section-title">
                Tecnologías y <span>herramientas.</span>
            </h2>

            <p className="skills__intro">
                Tecnologías y herramientas que he utilizado durante mi formación,
                experiencia profesional y proyectos personales.
            </p>
            </div>

            <div className="skills__grid">
            {skillGroups.map((group) => (
                <article className="skill-group" key={group.number}>
                <span className="skill-group__number">{group.number}</span>

                <h3>{group.title}</h3>

                <p className="skill-group__description">
                    {group.description}
                </p>

                <ul className="skill-group__technologies">
                    {group.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                    ))}
                </ul>
                </article>
            ))}
            </div>
        </div>
        </section>
    )
}

export default Skills