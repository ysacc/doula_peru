import styles from "./EditorialBlock.module.css";

type CTA = { label: string; href: string; variant: "primary" | "link" };

export default function EditorialBlock(props: {
    id?: string;
    icon?: string;
    eyebrow?: string;
    title: string;
    body: string;
    ctas?: CTA[];
}) {
    const { id, icon, eyebrow, title, body, ctas } = props;

    return (
        <section id={id} className={styles.block}>
            {icon && <div className={styles.icon}>{icon}</div>}
            {eyebrow && <div className={styles.eyebrow}>{eyebrow}</div>}
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.body}>{body}</p>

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
        </section>
    );
}
