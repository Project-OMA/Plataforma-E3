import styles from './Controls.module.css';
import mouse from '../../../../public/guide/mouse.png'
import teclado from '../../../../public/guide/teclado.png'
import { IoClose } from 'react-icons/io5';
import { useTranslation } from 'react-i18next';

export function Controls({
    active = false,
    setActive
}) {

    const { t } = useTranslation();

    if (!active) return null;

    return (
        <div
            className={styles.overlay}
            onClick={() => setActive(false)}
        >
            <div
                className={styles.dialog}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className={styles.closeButton}
                    onClick={() => setActive(false)}
                    aria-label="Fechar controles"
                >
                    <IoClose />
                </button>
                <h2 className={styles.title}>
                    {t('controls_modal')}
                </h2>
                <div className={styles.content}>

                    <div className={styles.controlCard}>

                        <h3 className={styles.cardTitle}>
                            {t('mouse')}
                        </h3>

                        <div className={styles.controlItem}>
                            <img
                                src={mouse}
                                alt="Mouse"
                                className={styles.controlImage}
                            />

                            <div className={styles.description}>
                                <p>
                                    <strong>{t('mouse_left')}:</strong> {t('mouse_left_description')}
                                </p>

                                <p>
                                    <strong>{t('mouse_right')}:</strong> {t('mouse_right_description')}
                                </p>
                            </div>
                        </div>

                    </div>
                    <div className={styles.divider}></div>

                    <div className={styles.controlCard}>

                        <h3 className={styles.cardTitle}>
                            {t('keyboard')}
                        </h3>

                        <div className={styles.controlItem}>
                            <img
                                src={teclado}
                                alt="Tecla E"
                                className={styles.controlImage}
                            />

                            <div className={styles.description}>
                                <p>
                                    {t('keyboard_e_description')} <strong>E</strong> {t('keyboard_e_description_end')}
                                </p>
                                <p>
                                    {t('eraser_description')}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}