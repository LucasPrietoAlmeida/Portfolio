import { useState } from 'react'
import './Navbar.css'

const navigationLinks = [
    { label: 'Sobre mí', href: '#sobre-mi' },
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Tecnologías', href: '#tecnologias' },
    { label: 'Trayectoria', href: '#trayectoria' },
]

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    function closeMenu() {
        setIsMenuOpen(false)
    }

    return (
        <header className="site-nav">
            <nav className="site-nav__content container" aria-label="Navegación principal">
                <a
                    className="site-nav__logo"
                    href="#inicio"
                    aria-label="Lucas Prieto Almeida - Inicio"
                    onClick={closeMenu}
                >
                    LP<span>.</span>
                </a>

                <button
                    className="site-nav__toggle"
                    type="button"
                    aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={isMenuOpen}
                    aria-controls="primary-navigation"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <span aria-hidden="true">{isMenuOpen ? '✕' : '☰'}</span>
                </button>

                <div
                    id="primary-navigation"
                    className={`site-nav__links ${isMenuOpen ? 'site-nav__links--open' : ''}`}
                >
                    {navigationLinks.map((link) => (
                        <a key={link.href} href={link.href} onClick={closeMenu}>
                            {link.label}
                        </a>
                    ))}

                    <a
                        className="site-nav__contact"
                        href="#contacto"
                        onClick={closeMenu}
                    >
                        Contactar
                    </a>
                </div>
            </nav>
        </header>
    )
}

export default Navbar
