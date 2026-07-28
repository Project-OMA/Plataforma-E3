import styles from './Tutorials.module.css';
import { startImportExportTutorial } from './ScriptDriver/ImportExportTutorial';
import { startElementsTutorial } from '../Tutorials/ScriptDriver/ElementsTutorial';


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
        <div className={styles.overlay}>
            <div className={styles.dialog}>

                <button
                    className={styles.closeButton}
                    onClick={() => setActive(false)}
                    aria-label="Fechar tutoriais"
                >
                    ×
                </button>

                <h2 className={styles.title}>
                    Tutoriais
                </h2>

                <div className={styles.content}>
                    <button
                        type="button"
                        onClick={onStartImportExport}
                    >
                        Importação e Exportação
                    </button>
                    <button
                        type="button"
                        onClick={onStartElements}
                    >
                        Elementos
                    </button>
                    <button
                        type="button"
                        onClick={onStartTools}
                    >
                        Ferramentas de edição
                    </button>
                    <button
                        type="button"
                        onClick={onStartSpritesCategory}
                    >
                        Categoria de sprites
                    </button>
                    <button
                        type="button"
                        onClick={onStartRightSidebar}
                    >
                        Barra lateral direita
                    </button>
                    <button
                        type="button"
                        onClick={onStartSettings}
                    >
                        Configurações
                    </button>
                </div>
            </div>
        </div>
    );
}