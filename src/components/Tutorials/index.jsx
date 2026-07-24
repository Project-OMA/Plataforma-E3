import styles from './Tutorials.module.css';
import { startImportExportTutorial } from './ScriptDriver/ImportExportTutorial';

export function Tutorials({
    active = false,
    setActive,
    onStartImportExport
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
                </div>

            </div>
        </div>
    );
}