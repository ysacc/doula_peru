import styles from "./ImageCarousel.module.css";

export default function ImageCarousel({ images }: { images: string[] }) {
    return (
        <div className={styles.wrap}>
            <div className={styles.carousel}>
                {images.map((src) => (
                    <div className={styles.item} key={src}>
                        <img className={styles.img} src={src} alt="" />
                    </div>
                ))}
            </div>
        </div>
    );
}
