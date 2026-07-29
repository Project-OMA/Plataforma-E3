import styles from './Tutorials.module.css';
import { Button } from '../../Button';
import { IoClose } from "react-icons/io5";

export function Tutorials({
    active = false,
    setActive,
    onStartImportExport,
    onStartElements,
    onStartTools,
    onStartSpritesCategory,
    onStartRightSidebar,
    onStartSettings
}) {
    if (!active) return null;

    return (
        <div className={styles.overlay} onClick={() => setActive(false)}>
            <div className={styles.dialog} onClick={(e) => e.stopPropagation()}>

                <button
                    className={styles.closeButton}
                    onClick={() => setActive(false)}
                    aria-label="Fechar tutoriais"
                >
                    <IoClose />
                </button>

                <h2 className={styles.title}>
                    Tutoriais
                </h2>

                <div className={styles.content}>

                    <Button
                        info="Importação e Exportação"
                        onClick={onStartImportExport}
                        borderTopLeftRadius={15}
                        borderTopRightRadius={15}
                        borderBottomRightRadius={15}
                        borderBottomLeftRadius={15}
                        style={{ width: '300px', boxShadow: '0 6px 14px rgba(0, 0, 0, 0.22)' }}
                    >
                        <span className={styles.buttonText}>
                            Importação e exportação
                        </span>
                    </Button>

                    <Button
                        info="Elementos"
                        onClick={onStartElements}
                        borderTopLeftRadius={15}
                        borderTopRightRadius={15}
                        borderBottomRightRadius={15}
                        borderBottomLeftRadius={15}
                        style={{ width: '300px', boxShadow: '0 6px 14px rgba(0, 0, 0, 0.22)' }}

                    >
                        <span className={styles.buttonText}>
                            Elementos
                        </span>
                    </Button>

                    <Button
                        info="Ferramentas de edição"
                        onClick={onStartTools}
                        borderTopLeftRadius={15}
                        borderTopRightRadius={15}
                        borderBottomRightRadius={15}
                        borderBottomLeftRadius={15}
                        style={{ width: '300px', boxShadow: '0 6px 14px rgba(0, 0, 0, 0.22)' }}

                    >
                        <span className={styles.buttonText}>
                            Ferramentas de edição
                        </span>
                    </Button>
                    <Button
                        info="Categoria de sprites"
                        onClick={onStartSpritesCategory}
                        borderTopLeftRadius={15}
                        borderTopRightRadius={15}
                        borderBottomRightRadius={15}
                        borderBottomLeftRadius={15}
                        style={{ width: '300px', boxShadow: '0 6px 14px rgba(0, 0, 0, 0.22)' }}

                    >
                        <span className={styles.buttonText}>
                            Categoria de sprites
                        </span>
                    </Button>

                    <Button
                        info="Barra lateral direita"
                        onClick={onStartRightSidebar}
                        borderTopLeftRadius={15}
                        borderTopRightRadius={15}
                        borderBottomRightRadius={15}
                        borderBottomLeftRadius={15}
                        style={{ width: '300px', boxShadow: '0 6px 14px rgba(0, 0, 0, 0.22)' }}
                    >
                        <span className={styles.buttonText}>
                            Barra lateral direita
                        </span>
                    </Button>

                    <Button
                        info="Configurações"
                        onClick={onStartSettings}
                        borderTopLeftRadius={15}
                        borderTopRightRadius={15}
                        borderBottomRightRadius={15}
                        borderBottomLeftRadius={15}
                        style={{ width: '300px', boxShadow: '0 6px 14px rgba(0, 0, 0, 0.22)' }}
                    >
                        <span className={styles.buttonText}>
                            Configurações
                        </span>
                    </Button>
                </div>
            </div>
        </div>
    );
}