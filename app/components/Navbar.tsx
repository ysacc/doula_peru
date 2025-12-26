import styles from "./Navbar.module.css";

export default function Navbar() {
    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <div className={styles.brand}>
                    <span className={styles.logo}>Logo</span>
                </div>

                <nav className={styles.nav}>
                    <a href="#sobre">Sobre la doula</a>
                    <a href="#servicios">Servicios</a>
                    <a href="#recursos">Recursos</a>
                    <a href="#faq">FAQ</a>
                </nav>

                <a className={styles.cta} href="#contacto">
                    Reservar
                </a>
            </div>
        </header>
    );
}
