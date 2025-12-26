import styles from "./SplitSection.module.css";

type CTA = { label: string; href: string; variant: "primary" | "link" };

export default function SplitSection(props: {
    id?: string;
    eyebrow?: string;
    title: string;
    body: string;
    bullets?: string[];
    ctas?: CTA[];
    image: string;
    reverse?: boolean;
}) {
    const { id, eyebrow, title, body, bullets, ctas, image, reverse } = props;

    return (
        <section id={id} className={`${styles.split} ${reverse ? styles.reverse : ""}`}>
            <div className={styles.text}>
                {eyebrow && <div className={styles.eyebrow}>{eyebrow}</div>}
                <h2 className={styles.title}>{title}</h2>
                <p className={styles.body}>{body}</p>

                {bullets?.length ? (
                    <ul className={styles.bullets}>
                        {bullets.map((b) => (
                            <li key={b}>{b}</li>
                        ))}
                    </ul>
                ) : null}

                {ctas?.length ? (
                    <div className={styles.ctas}>
                        {ctas.map((c) =>
                            c.variant === "primary" ? (
                                <a key={c.label} className={styles.primary} href={c.href}>
                                    {c.label}
                                </a>
                            ) : (
                                <a key={c.label} className={styles.link} href={c.href}>
                                    {c.label} →
                                </a>
                            )
                        )}
                    </div>
                ) : null}
            </div>

            <div className={styles.media}>
                <img className={styles.image} src={image} alt="" />
            </div>
        </section>
    );
}
