import styles from './Tutorials.module.css';
import { Button } from '../../Button';
import { IoClose } from "react-icons/io5";
import { useTranslation } from 'react-i18next';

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
    const { t } = useTranslation();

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
                    {t('tutorials')}
                </h2>

                <div className={styles.content}>

                    <Button
                        info={t('tutorial_import_export')}
                        onClick={onStartImportExport}
                        borderTopLeftRadius={15}
                        borderTopRightRadius={15}
                        borderBottomRightRadius={15}
                        borderBottomLeftRadius={15}
                        style={{ width: '300px', boxShadow: '0 6px 14px rgba(0, 0, 0, 0.22)' }}
                    >
                        <span className={styles.buttonText}>
                            {t('tutorial_import_export')}
                        </span>
                    </Button>

                    <Button
                        info={t('tutorial_elements')}
                        onClick={onStartElements}
                        borderTopLeftRadius={15}
                        borderTopRightRadius={15}
                        borderBottomRightRadius={15}
                        borderBottomLeftRadius={15}
                        style={{ width: '300px', boxShadow: '0 6px 14px rgba(0, 0, 0, 0.22)' }}

                    >
                        <span className={styles.buttonText}>
                            {t('tutorial_elements')}
                        </span>
                    </Button>

                    <Button
                        info={t('tutorial_tools')}
                        onClick={onStartTools}
                        borderTopLeftRadius={15}
                        borderTopRightRadius={15}
                        borderBottomRightRadius={15}
                        borderBottomLeftRadius={15}
                        style={{ width: '300px', boxShadow: '0 6px 14px rgba(0, 0, 0, 0.22)' }}

                    >
                        <span className={styles.buttonText}>
                            {t('tutorial_tools')}
                        </span>
                    </Button>
                    <Button
                        info={t('tutorial_sprites_category')}
                        onClick={onStartSpritesCategory}
                        borderTopLeftRadius={15}
                        borderTopRightRadius={15}
                        borderBottomRightRadius={15}
                        borderBottomLeftRadius={15}
                        style={{ width: '300px', boxShadow: '0 6px 14px rgba(0, 0, 0, 0.22)' }}

                    >
                        <span className={styles.buttonText}>
                            {t('tutorial_sprites_category')}
                        </span>
                    </Button>

                    <Button
                        info={t('tutorial_right_sidebar')}
                        onClick={onStartRightSidebar}
                        borderTopLeftRadius={15}
                        borderTopRightRadius={15}
                        borderBottomRightRadius={15}
                        borderBottomLeftRadius={15}
                        style={{ width: '300px', boxShadow: '0 6px 14px rgba(0, 0, 0, 0.22)' }}
                    >
                        <span className={styles.buttonText}>
                            {t('tutorial_right_sidebar')}
                        </span>
                    </Button>

                    <Button
                        info={t('tutorial_settings')}
                        onClick={onStartSettings}
                        borderTopLeftRadius={15}
                        borderTopRightRadius={15}
                        borderBottomRightRadius={15}
                        borderBottomLeftRadius={15}
                        style={{ width: '300px', boxShadow: '0 6px 14px rgba(0, 0, 0, 0.22)' }}
                    >
                        <span className={styles.buttonText}>
                            {t('tutorial_settings')}
                        </span>
                    </Button>
                </div>
            </div>
        </div>
    );
}