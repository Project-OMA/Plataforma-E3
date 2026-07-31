import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';

export function startRightSidebarTutorial({
    setIsAttributesOpen,
    setIsHelpOpen,
    setIsDisplayOpen,
    t
}) {

    const driverObj = driver({
        animate: true,
        overlayOpacity: 0.7,
        stagePadding: 6,
        stageRadius: 8,
        popoverClass: 'oma-tutorial-popover',
        nextBtnText: t('driver_next'),
        prevBtnText: t('driver_previous'),
        doneBtnText: t('driver_finish')
    });

    driverObj.setSteps([
        {
            element: `[aria-label="${t('tutorial_sprite_attributes_label')}"]`,
            popover: {
                title: t('tutorial_sprite_attributes_title'),
                description: t('tutorial_sprite_attributes_description'),
                side: 'left',
                align: 'start',

                onNextClick: () => {
                    setIsAttributesOpen(false);
                    setIsDisplayOpen(false);
                    setIsHelpOpen(true);
                    driverObj.moveNext();
                }
            }
        },

        {
            element: `[aria-label="${t('tutorial_help_label')}"]`,
            popover: {
                title: t('tutorial_help_title'),
                description: t('tutorial_help_description'),
                side: 'left',
                align: 'start',

                onPrevClick: () => {
                    setIsHelpOpen(false);
                    setIsDisplayOpen(false);
                    setIsAttributesOpen(true);
                    driverObj.movePrevious();
                }
            }
        },

        {
            element: `[aria-label="${t('tutorial_controls_label')}"]`,
            popover: {
                title: t('tutorial_controls_title'),
                description: t('tutorial_controls_description'),
                side: 'left',
                align: 'center'
            }
        },

        {
            element: `[aria-label="${t('tutorial_tutorials_label')}"]`,
            popover: {
                title: t('tutorial_tutorials_title'),
                description: t('tutorial_tutorials_description'),
                side: 'left',
                align: 'center'
            }
        },

        {
            element: `[aria-label="${t('tutorial_about_label')}"]`,
            popover: {
                title: t('tutorial_about_title'),
                description: t('tutorial_about_description'),
                side: 'left',
                align: 'center',

                onNextClick: () => {
                    setIsAttributesOpen(false);
                    setIsHelpOpen(false);
                    setIsDisplayOpen(true);
                    driverObj.moveNext();
                }
            }
        },

        {
            element: `[aria-label="${t('tutorial_display_label')}"]`,
            popover: {
                title: t('tutorial_display_title'),
                description: t('tutorial_display_description'),
                side: 'left',
                align: 'start',

                onPrevClick: () => {
                    setIsDisplayOpen(false);
                    setIsHelpOpen(true);
                    setIsAttributesOpen(false);
                    driverObj.movePrevious();
                }
            }
        }
    ]);

    driverObj.drive();
}