import './Contact.css'

function Contact() {
    return (
        <section className="contact section" id="contacto">
            <div className="container">
                <div className="contact__content">
                    <span className="eyebrow">05 / Contacto</span>

                    <h2 className="section-title">
                        ¿Hablamos de tu <span>próximo proyecto?</span>
                    </h2>

                    <p className="contact__description">
                        Estoy abierto a nuevas oportunidades profesionales en desarrollo
                        web y Full Stack. Si quieres contactar conmigo, estaré encantado
                        de hablar contigo.
                    </p>

                    <a
                        className="contact__email"
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=lucasprietoalmeidaan@gmail.com"
                        target="_blank"
                        rel="noreferrer"
                    >
                        lucasprietoalmeidaan@gmail.com
                        <span aria-hidden="true">↗</span>
                    </a>

                    <div className="contact__links">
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

                        <a
                            className="contact__cv"
                            href="/documents/CV_LucasPrietoAlmeida.pdf"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Descargar CV
                            <span aria-hidden="true">↓</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
