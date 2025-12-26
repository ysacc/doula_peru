"use client";

import { useState } from "react";
import styles from "./FAQ.module.css";

const items = [
    {
        q: "¿Qué hace exactamente una doula?",
        a: "Brinda apoyo emocional, físico e informativo. No realiza procedimientos médicos ni diagnósticos.",
    },
    {
        q: "¿Una doula reemplaza a obstetra o médico?",
        a: "No. Complementa la atención clínica con acompañamiento continuo y herramientas prácticas.",
    },
    {
        q: "¿El acompañamiento aplica si tendré cesárea?",
        a: "Sí. Aplica para cesárea programada o no programada, según políticas del centro de salud.",
    },
    {
        q: "¿Pueden acompañar en clínicas u hospitales?",
        a: "Depende del establecimiento. Se coordina con anticipación y se respetan normas de ingreso.",
    },
];

export default function FAQ() {
    const [open, setOpen] = useState<number | null>(0);

    return (
        <div className={styles.wrap}>
            {items.map((it, idx) => {
                const isOpen = open === idx;
                return (
                    <div key={it.q} className={styles.item}>
                        <button
                            className={styles.q}
                            onClick={() => setOpen(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                        >
                            <span>{it.q}</span>
                            <span className={styles.plus}>{isOpen ? "–" : "+"}</span>
                        </button>

                        {isOpen && <div className={styles.a}>{it.a}</div>}
                    </div>
                );
            })}
        </div>
    );
}
