import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';

export function startToolsTutorial() {
    const driverObj = driver({
        overlayOpacity: 0.7,
        stagePadding: 5,
        stageRadius: 8,
        popoverClass: 'oma-tutorial-popover'
    });

    driverObj.setSteps([
        {
            element: '[aria-label="Desfazer"]',
            popover: {
                title: 'Desfazer',
                description: 'Desfaz a última ação realizada no mapa',
                side: 'top',
                align: 'start'
            }
        },
        {
            element: '[aria-label="apagador (E)"]',
            popover: {
                title: 'Apagador',
                description: 'Ativa a ferramenta de apagar elementos do mapa. Utilize o ícone ou pressione E no teclado',
                side: 'top',
                align: 'start'
            }
        }
    ]);

    driverObj.drive();
}