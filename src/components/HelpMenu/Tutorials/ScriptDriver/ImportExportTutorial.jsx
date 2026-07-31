import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';

export function startImportExportTutorial(t) {
    const driverObj = driver({
        overlayOpacity: 0.7,
        stagePadding: 5,
        stageRadius: 8,
        popoverClass: 'oma-tutorial-popover',
        nextBtnText: t('driver_next'),
        prevBtnText: t('driver_previous'),
        doneBtnText: t('driver_finish')
    });

    driverObj.setSteps([
        {
            element: `[aria-label="${t('tutorial_menu_label')}"]`,
            popover: {
                title: t('tutorial_menu_title'),
                description: t('tutorial_menu_description'),
                side: 'right',
                align: 'start'
            }
        },
        {
            element: `[aria-label="${t('tutorial_new_label')}"]`,
            popover: {
                title: t('tutorial_new_title'),
                description: t('tutorial_new_description'),
                side: 'right',
                align: 'start'
            }
        },
        {
            element: `[aria-label="${t('tutorial_save_label')}"]`,
            popover: {
                title: t('tutorial_save_title'),
                description: t('tutorial_save_description'),
                side: 'right',
                align: 'start'
            }
        },
        {
            element: `[aria-label="${t('tutorial_open_label')}"]`,
            popover: {
                title: t('tutorial_open_title'),
                description: t('tutorial_open_description'),
                side: 'right',
                align: 'start'
            }
        }
    ]);

    driverObj.drive();
}