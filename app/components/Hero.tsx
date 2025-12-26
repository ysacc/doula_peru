import styles from "./Hero.module.css";

type Cta = { label: string; href: string };

export default function Hero(props: {
    title: string;
    subtitle: string;
    primaryCta: Cta;
    secondaryCta: Cta;
    backgroundImage: string;
}) {
    const { title, subtitle, primaryCta, secondaryCta, backgroundImage } = props;

    return (
        <section className={styles.hero}>
            <div
                className={styles.bg}
                style={{ backgroundImage: `url(${backgroundImage})` }}
                aria-hidden="true"
            />
            <div className={styles.overlay} />

            <div className={styles.inner}>
                <h1 className={styles.title}>{title}</h1>
                <p className={styles.subtitle}>{subtitle}</p>

                <div className={styles.ctas}>
                    <a className={styles.primary} href={primaryCta.href}>
                        {primaryCta.label}
                    </a>
                    <a className={styles.secondary} href={secondaryCta.href}>
                        {secondaryCta.label}
                    </a>
                </div>
            </div>
        </section>
    );
}
