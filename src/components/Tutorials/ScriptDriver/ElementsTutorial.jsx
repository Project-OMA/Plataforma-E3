import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';

export function startElementsTutorial() {
    const driverObj = driver({
        overlayOpacity: 0.7,
        stagePadding: 5,
        stageRadius: 8,
        popoverClass: 'oma-tutorial-popover'
    });

    driverObj.setSteps([
        {
            element: '[aria-label="Elementos do Mapa"]',
            popover: {
                title: 'Elementos',
                description: 'Nesta aba você pode visualizar e gerenciar os elementos utilizados no mapa',
                side: 'left',
                align: 'start'
            }
        },
        {
            element: '[aria-label="visualizar"]',
            popover: {
                title: 'Visualizar',
                description: 'Utilize esta opção para habilitar ou desabilitar a exibição dos elementos desta categoria no mapa',
                side: 'right',
                align: 'start'
            }
        },
        {
            element: '[aria-label="Trancar"]',
            popover: {
                title: 'Trancar',
                description: 'Utilize esta opção para trancar o objeto',
                side: 'right',
                align: 'start'
            }
        },
        {
            element: '[aria-label="Expandir layer"]',
            popover: {
                title: 'Expandir',
                description: 'Utilize esta opção para expandir os elementos desta categoria',
                side: 'right',
                align: 'start'
            }
        }
    ]);

    driverObj.drive();

}