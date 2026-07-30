import { FaQuestion } from 'react-icons/fa6';
import { useTileMap } from '../../contexts/TileMapContext';
import { Sidebar } from '../Sidebar';
import { spritesMap } from '../../SpritesMap';
import styles from './Banners.module.css'

import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';

import { Tutorials } from '../HelpMenu/Tutorials';
import { Controls } from '../HelpMenu/Controls';
import { startImportExportTutorial } from '../HelpMenu/Tutorials/ScriptDriver/ImportExportTutorial';
import { startElementsTutorial } from '../HelpMenu/Tutorials/ScriptDriver/ElementsTutorial';
import { startToolsTutorial } from '../HelpMenu/Tutorials/ScriptDriver/ToolsTutorial';
import { startSpritesCategoryTutorial } from '../HelpMenu/Tutorials/ScriptDriver/SpritesCategoryTutorial';
import { startRightSidebarTutorial } from '../HelpMenu/Tutorials/ScriptDriver/RightSidebarTutorial';
import { startSettingsTutorial } from '../HelpMenu/Tutorials/ScriptDriver/SettingsTutorial';

const banners = [
    { id: 1, img: "controles.jpg", titulo: "controls" },
    { id: 2, img: "tutoriais.jpg", titulo: "tutorials" },
    { id: 3, img: "sobre.jpg", titulo: "about" },
];

export function Banners() {

    const { t } = useTranslation();
    const [isTutorialsOpen, setIsTutorialsOpen] = useState(false);
    const [shouldStartImportExportTutorial, setShouldStartImportExportTutorial] = useState(false);
    const [shouldStartElementsTutorial, setShouldStartElementsTutorial] = useState(false);
    const [shouldStartToolsTutorial, setShouldStartToolsTutorial] = useState(false);
    const [shouldStartSpritesCategoryTutorial, setShouldStartSpritesCategoryTutorial] = useState(false);
    const [shouldStartRightSidebarTutorial, setShouldStartRightSidebarTutorial] = useState(false);
    const [shouldStartSettingsTutorial, setShouldStartSettingsTutorial] = useState(false);
    const [isControlsOpen, setIsControlsOpen] = useState(false);

    const {
        isHelpOpen, setIsHelpOpen, setDisplacementSidebarHelp,
        setIsDisplayOpen, displacementSidebarDisplay,
        setIsAttributesOpen,
        setSettingsOpen,
        isMenuOpen,
        setIsMenuOpen,
        isElementsOpen,
        setIsElementsOpen,
        setSelectedCategory,
        isAttributesOpen
    } = useTileMap();

    const handleHelpOpen = () => {
        setIsHelpOpen(!isHelpOpen);
        setIsDisplayOpen(false);
        setIsAttributesOpen(false);
    }

    const handleImportExportTutorial = () => {
        setIsTutorialsOpen(false);
        setShouldStartImportExportTutorial(true);
        setIsMenuOpen(true);
    };

    const handleElementsTutorial = () => {
        setIsTutorialsOpen(false);
        setShouldStartElementsTutorial(true);
        setIsElementsOpen(true);
    };

    const handleToolsTutorial = () => {
        setIsTutorialsOpen(false);
        setShouldStartToolsTutorial(true);
    };

    const handleSpritesCategoryTutorial = () => {
        setIsTutorialsOpen(false);
        setShouldStartSpritesCategoryTutorial(true);

        const firstSpriteCategory = spritesMap.find(
            item => item.sprites?.length > 0
        )?.category ?? null;

        setSelectedCategory(firstSpriteCategory);
    };

    const handleRightSidebarTutorial = () => {
        setIsTutorialsOpen(false);

        setIsHelpOpen(false);
        setIsDisplayOpen(false);
        setIsAttributesOpen(true);

        setShouldStartRightSidebarTutorial(true);
    };

    const handleSettingsTutorial = () => {
        setIsTutorialsOpen(false);
        setShouldStartSettingsTutorial(true);
        setSettingsOpen(true);
    };

    useEffect(() => {
        if (isHelpOpen) {
            setSettingsOpen(false);
        }
    }, [isHelpOpen])

    useEffect(() => {
        if (shouldStartImportExportTutorial && isMenuOpen) {
            startImportExportTutorial(t);
            setShouldStartImportExportTutorial(false);
        }
    }, [shouldStartImportExportTutorial, isMenuOpen]);

    useEffect(() => {
        if (shouldStartElementsTutorial && isElementsOpen) {
            startElementsTutorial(t);
            setShouldStartElementsTutorial(false);
        }
    }, [shouldStartElementsTutorial, isElementsOpen]);

    useEffect(() => {
        if (shouldStartToolsTutorial) {
            startToolsTutorial(t);
            setShouldStartToolsTutorial(false);
        }
    }, [shouldStartToolsTutorial]);

    useEffect(() => {
        if (shouldStartSpritesCategoryTutorial) {
            startSpritesCategoryTutorial(t);
            setShouldStartSpritesCategoryTutorial(false);
        }
    }, [shouldStartSpritesCategoryTutorial]);

    useEffect(() => {
        if (shouldStartRightSidebarTutorial && isAttributesOpen) {
            startRightSidebarTutorial({
                setIsAttributesOpen,
                setIsHelpOpen,
                setIsDisplayOpen,
                t
            });

            setShouldStartRightSidebarTutorial(false);
        }
    }, [shouldStartRightSidebarTutorial, isAttributesOpen]);

    useEffect(() => {
        if (shouldStartSettingsTutorial) {
            startSettingsTutorial({
                setSettingsOpen,
                t
            });

            setShouldStartSettingsTutorial(false);
        }
    }, [shouldStartSettingsTutorial]);

    return (
        <>
            <Sidebar
                title={t('help')}
                icon={<FaQuestion />}
                active={isHelpOpen}
                borderTopLeftRadiusButton={15}
                borderBottomLeftRadiusButton={15}
                borderTopLeftRadiusBody={15}
                positionBottom={106}
                horizontalAlignment="bottom"
                verticalAlignment="left"
                toggleSidebar={isHelpOpen}
                onClick={handleHelpOpen}
                setDisplacementSidebar={setDisplacementSidebarHelp}
                positionLeft={displacementSidebarDisplay}
            >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {banners.map(banner => (
                        <div
                            className={styles.banner}
                            onClick={() => {
                                if (banner.id === 1) {
                                    setIsControlsOpen(true);
                                }
                                if (banner.id === 2) {
                                    setIsTutorialsOpen(true);
                                }
                            }}
                            style={{
                                background: `url(/banners/${banner.img})`,
                                backgroundPosition: 'center center',
                                backgroundSize: 'cover',
                                backgroundRepeat: 'no-repeat',
                                width: '250px'
                            }}
                            tabIndex={0}
                            aria-label={t(`${banner.titulo}`)}
                        >
                            <div className={styles.bannerContent}>
                                <h4 className={styles.title}>
                                    {t(`${banner.titulo}`)}
                                </h4>
                            </div>
                        </div>
                    ))}
                </div>
            </Sidebar>
            <Tutorials
                active={isTutorialsOpen}
                setActive={setIsTutorialsOpen}
                onStartImportExport={handleImportExportTutorial}
                onStartElements={handleElementsTutorial}
                onStartTools={handleToolsTutorial}
                onStartSpritesCategory={handleSpritesCategoryTutorial}
                onStartRightSidebar={handleRightSidebarTutorial}
                onStartSettings={handleSettingsTutorial}
            />
            <Controls
                active={isControlsOpen}
                setActive={setIsControlsOpen}
            />
        </>
    )
}