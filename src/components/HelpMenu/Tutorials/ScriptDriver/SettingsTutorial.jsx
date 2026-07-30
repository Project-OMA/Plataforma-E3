import { driver } from "driver.js";
import "driver.js/dist/driver.css";

export function startSettingsTutorial({
    setSettingsOpen,
    t
}) {

    const driverObj = driver({
        showProgress: true,
        animate: true,
        overlayOpacity: 0.7,
        stagePadding: 6,
        stageRadius: 8,
        popoverClass: "oma-tutorial-popover"
    });

    driverObj.setSteps([
        {
            element: `[aria-label="${t('tutorial_settings_label')}"]`,
            popover: {
                title: t('tutorial_settings_title'),
                description: t('tutorial_settings_description'),
                side: "left",
                align: "start"
            }
        },

        {
            element: `[aria-label="${t('tutorial_map_dimensions_label')}"]`,
            popover: {
                title: t('tutorial_map_dimensions_title'),
                description: t('tutorial_map_dimensions_description'),
                side: "left",
                align: "start"
            }
        },

        {
            element: `[aria-label="${t('tutorial_language_label')}"]`,
            popover: {
                title: t('tutorial_language_title'),
                description: t('tutorial_language_description'),
                side: "left",
                align: "start"
            }
        },

        {
            element: `[aria-label="${t('tutorial_sound_feedback_label')}"]`,
            popover: {
                title: t('tutorial_sound_feedback_title'),
                description: t('tutorial_sound_feedback_description'),
                side: "left",
                align: "start"
            }
        },

        {
            element: `[aria-label="${t('tutorial_advanced_mode_label')}"]`,
            popover: {
                title: t('tutorial_advanced_mode_title'),
                description: t('tutorial_advanced_mode_description'),
                side: "left",
                align: "start"
            }
        }
    ]);

    driverObj.drive();
}