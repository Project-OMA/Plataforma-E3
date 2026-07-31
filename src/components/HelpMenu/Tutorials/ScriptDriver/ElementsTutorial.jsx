import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';

export function startElementsTutorial(t) {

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
            element: `[aria-label="${t('map_elements')}"]`,
            popover: {
                title: t('tutorial_elements_title'),
                description: t('tutorial_elements_description'),
                side: 'left',
                align: 'start'
            }
        },
        {
            element: `[aria-label="${t('tutorial_visibility_label').toLowerCase()}"]`,
            popover: {
                title: t('tutorial_visibility_title'),
                description: t('tutorial_visibility_description'),
                side: 'right',
                align: 'start'
            }
        },
        {
            element: `[aria-label="${t('tutorial_lock_label')}"]`,
            popover: {
                title: t('tutorial_lock_title'),
                description: t('tutorial_lock_description'),
                side: 'right',
                align: 'start'
            }
        },
        {
            element: `[aria-label="${t('tutorial_expand_label')}"]`,
            popover: {
                title: t('tutorial_expand_title'),
                description: t('tutorial_expand_description'),
                side: 'right',
                align: 'start'
            }
        }
    ]);

    driverObj.drive();

}