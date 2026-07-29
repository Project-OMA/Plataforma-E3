import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';

export function startSpritesCategoryTutorial() {
    const driverObj = driver({
        overlayOpacity: 0.7,
        stagePadding: 5,
        stageRadius: 8,
        popoverClass: 'oma-tutorial-popover'
    });

    driverObj.setSteps([
        {
            element: '[aria-label="Categoria de Sprites"]',
            popover: {
                title: 'Categorias',
                description: 'Aqui você escolhe a categoria dos elementos disponíveis para adicionar ao mapa.',
                side: 'right',
                align: 'start'
            }
        },
        {
            element: '[aria-label="sprites"] > :first-child',
            popover: {
                title: 'Elementos',
                description: 'Após selecionar uma categoria, seus elementos ficam disponíveis aqui para serem utilizados no mapa.',
                side: 'top',
                align: 'center'
            }
        }
    ]);

    driverObj.drive();
}