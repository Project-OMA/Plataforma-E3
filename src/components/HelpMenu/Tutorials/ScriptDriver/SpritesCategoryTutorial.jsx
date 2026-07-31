import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';

export function startSpritesCategoryTutorial(t) {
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
            element: `[aria-label="${t('tutorial_sprite_categories_label')}"]`,
            popover: {
                title: t('tutorial_sprite_categories_title'),
                description:t('tutorial_sprite_categories_description'),
                side: 'right',
                align: 'start'
            }
        },
        {
            element: `[aria-label="${t('tutorial_sprites_label')}"] > :first-child`,
            popover: {
                title: t('tutorial_sprites_title'),
                description: t('tutorial_sprites_description'),
                side: 'top',
                align: 'center'
            }
        }
    ]);

    driverObj.drive();
}