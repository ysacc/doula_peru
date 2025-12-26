// components/Carousel.tsx
import styles from "./Carousel.module.css";

export default function Carousel({ children }: { children: React.ReactNode }) {
    return (
        <div className={styles.carousel}>
            <div className={styles.track}>{children}</div>
        </div>
    );
}
