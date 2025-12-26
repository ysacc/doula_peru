import styles from "./Packages.module.css";

const pkgs = [
    {
        name: "Prenatal",
        price: "Contactar para precio",
        items: ["Sesiones de preparación emocional", "Plan de parto", "Guía e información"],
    },
    {
        name: "Birth support",
        price: "Contactar para precio",
        items: ["Acompañamiento continuo", "Medidas de confort", "Apoyo a pareja/familia", "Defensa de tus deseos"],
    },
    {
        name: "Integral",
        price: "Contactar para precio",
        items: ["Embarazo a posparto", "Apoyo prenatal y parto", "Apoyo emocional posparto", "Guía de ajuste y lactancia (básica)"],
    },
];

export default function Packages() {
    return (
        <section className={styles.section}>
            <div className={styles.head}>
                <div className={styles.eyebrow}>Packages</div>
                <h2 className={styles.title}>Choose your path</h2>
                <p className={styles.body}>
                    Cada paquete se adapta a tu etapa: embarazo, parto o acompañamiento integral.
                </p>
            </div>

            <div className={styles.grid}>
                {pkgs.map((p) => (
                    <div className={styles.card} key={p.name}>
                        <div className={styles.pkgName}>{p.name}</div>
                        <div className={styles.pkgPrice}>{p.price}</div>

                        <div className={styles.sep} />

                        <div className={styles.includes}>Includes</div>
                        <ul className={styles.list}>
                            {p.items.map((it) => (
                                <li key={it}>{it}</li>
                            ))}
                        </ul>

                        <a className={styles.btn} href="#contacto">
                            Get started
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
}
