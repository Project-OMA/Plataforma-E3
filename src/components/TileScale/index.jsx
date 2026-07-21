import styles from './TileScale.module.css';

export function TileScale({ style }) {
    return (
        <div
            className={styles.container}
            style={style}
            aria-label="Escala do grid: cada tile representa 0,5 metro por 0,5 metro."
        >
            <span className={styles.tileIcon} aria-hidden="true" />
            <span className={styles.equals} aria-hidden="true">=</span>
            <span className={styles.text}>0,5 m × 0,5 m</span>
        </div>
    );
}