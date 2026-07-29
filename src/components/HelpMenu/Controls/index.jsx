import styles from './Controls.module.css';
import mouse from '../../../../public/guide/mouse.png'
import teclado from '../../../../public/guide/teclado.png'
import { IoClose } from 'react-icons/io5';

export function Controls({
    active = false,
    setActive
}) {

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
                    Controles
                </h2>
                <div className={styles.content}>

                    <div className={styles.controlCard}>

                        <h3 className={styles.cardTitle}>
                            Mouse
                        </h3>

                        <div className={styles.controlItem}>
                            <img
                                src={mouse}
                                alt="Mouse"
                                className={styles.controlImage}
                            />

                            <div className={styles.description}>
                                <p>
                                    <strong>Botão esquerdo:</strong> ativa e interage com os elementos
                                </p>

                                <p>
                                    <strong>Botão direito:</strong> rotaciona ou apaga o elemento selecionado
                                </p>
                            </div>
                        </div>

                    </div>
                    <div className={styles.divider}></div>

                    <div className={styles.controlCard}>

                        <h3 className={styles.cardTitle}>
                            Teclado
                        </h3>

                        <div className={styles.controlItem}>
                            <img
                                src={teclado}
                                alt="Tecla E"
                                className={styles.controlImage}
                            />

                            <div className={styles.description}>
                                <p>
                                    Pressione <strong>E</strong> para ativar ou desativar o apagador
                                </p>
                                <p>
                                    Com o apagador ativado, clique e arraste com o botão esquerdo do mouse sobre a área que deseja apagar
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}