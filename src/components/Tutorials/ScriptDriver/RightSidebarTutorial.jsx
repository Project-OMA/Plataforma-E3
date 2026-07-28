import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';

export function startRightSidebarTutorial({
    setIsAttributesOpen,
    setIsHelpOpen,
    setIsDisplayOpen
}) {

    const driverObj = driver({
        showProgress: true,
        animate: true,
        overlayOpacity: 0.7,
        stagePadding: 6,
        stageRadius: 8,
        popoverClass: 'oma-tutorial-popover'
    });

    driverObj.setSteps([
        {
            element: '[aria-label="Atributos do Sprite"]',
            popover: {
                title: 'Atributos do Sprite',
                description:
                    'Nesta aba são exibidas e editadas as propriedades do elemento atualmente selecionado no mapa',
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
            element: '[aria-label="Ajuda"]',
            popover: {
                title: 'Ajuda',
                description:
                    'Nesta aba estão disponíveis materiais de apoio e informações sobre a plataforma',
                side: 'left',
                align: 'start'
            }
        },

        {
            element: '[aria-label="Controles"]',
            popover: {
                title: 'Controles',
                description:
                    'Nesta aba estão disponíveis os atalhos e controles utilizados para interagir com o editor',
                side: 'left',
                align: 'center'
            }
        },

        {
            element: '[aria-label="Tutoriais"]',
            popover: {
                title: 'Tutoriais',
                description:
                    'Nesta aba estão disponíveis os tutoriais guiados para auxiliar no uso da plataforma',
                side: 'left',
                align: 'center'
            }
        },

        {
            element: '[aria-label="Sobre"]',
            popover: {
                title: 'Sobre',
                description:
                    'Nesta aba são apresentadas informações gerais sobre a plataforma e seu desenvolvimento',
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
            element: '[aria-label="Exibir"]',
            popover: {
                title: 'Exibir',
                description:
                    'Nesta aba é possível controlar a visualização dos elementos do mapa, exibindo ou ocultando as categorias disponíveis no editor',
                side: 'left',
                align: 'start',
            }
        }
    ]);

    driverObj.drive();
}