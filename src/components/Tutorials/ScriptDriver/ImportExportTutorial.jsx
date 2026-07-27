import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';

export function startImportExportTutorial() {
    const driverObj = driver({
        overlayOpacity: 0.7,
        stagePadding: 5,
        stageRadius: 8,
        popoverClass: 'oma-tutorial-popover'
    });

    driverObj.setSteps([
        {
            element: '[aria-label="Menu"]',
            popover: {
                title: 'Menu',
                description: 'Este menu reúne as principais opções de gerenciamento do mapa',
                side: 'right',
                align: 'start'
            }
        },
        {
            element: '[aria-label="novo"]',
            popover: {
                title: 'Novo',
                description: 'Utilize essa opção para abrir um novo editor',
                side: 'right',
                align: 'start'
            }
        },
        {
            element: '[aria-label="salvar"]',
            popover: {
                title: 'Salvar',
                description: 'Utilize esta opção para salvar o mapa que está sendo editado',
                side: 'right',
                align: 'start'
            }
        },
        {
            element: '[aria-label="abrir"]',
            popover: {
                title: 'Abrir',
                description: 'Utilize esta opção para abrir um mapa previamente salvo',
                side: 'right',
                align: 'start'
            }
        }
    ]);

    driverObj.drive();
}