import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';

export function startToolsTutorial(t) {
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
            element: `[aria-label="${t('tutorial_undo_label')}"]`,
            popover: {
                title: t('tutorial_undo_title'),
                description: t('tutorial_undo_description'),
                side: 'top',
                align: 'start'
            }
        },
        {
            element: `[aria-label="${t('tutorial_eraser_label')}"]`,
            popover: {
                title: t('tutorial_eraser_title'),
                description: t('tutorial_eraser_description'),
                side: 'top',
                align: 'start'
            }
        }
    ]);

    driverObj.drive();
}