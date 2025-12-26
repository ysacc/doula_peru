import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <div className={styles.left}>
                    <div className={styles.title}>Stay connected with us</div>
                    <p className={styles.desc}>
                        Recibe recursos e información sobre embarazo, parto y posparto.
                    </p>

                    <div className={styles.ctas}>
                        <a className={styles.primary} href="#recursos">Explore</a>
                        <a className={styles.secondary} href="#contacto">Connect</a>
                    </div>

                    <div className={styles.copy}>© {new Date().getFullYear()} – Doula Perú</div>
                </div>

                <div className={styles.right}>
                    <div className={styles.col}>
                        <div className={styles.colTitle}>Sitemap</div>
                        <a href="#sobre">About doula</a>
                        <a href="#servicios">Services</a>
                        <a href="#faq">FAQ</a>
                        <a href="#contacto">Contact</a>
                    </div>

                    <div className={styles.col}>
                        <div className={styles.colTitle}>Legal</div>
                        <a href="#faq">Privacy policy</a>
                        <a href="#faq">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
