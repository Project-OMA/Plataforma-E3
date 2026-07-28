import { driver } from "driver.js";
import "driver.js/dist/driver.css";

export function startSettingsTutorial({
    setSettingsOpen
}) {

    const driverObj = driver({
        showProgress: true,
        animate: true,
        overlayOpacity: 0.7,
        stagePadding: 6,
        stageRadius: 8,
        popoverClass: "oma-tutorial-popover"
    });

    driverObj.setSteps([
        {
            element: '[aria-label="Configurações"]',
            popover: {
                title: "Configurações",
                description: "Nesta aba estão reunidas as principais configurações da plataforma",
                side: "left",
                align: "start"
            }
        },

        {
            element: '[aria-label="form-container"]',
            popover: {
                title: "Dimensões do mapa",
                description: "Defina o tamanho do mapa ajustando sua largura e altura",
                side: "left",
                align: "start"
            }
        },

        {
            element: '[aria-label="flags-container"]',
            popover: {
                title: "Idioma",
                description: "Escolha o idioma da plataforma",
                side: "left",
                align: "start"
            }
        },

        {
            element: '[aria-label="feedback-container"]',
            popover: {
                title: "Feedback sonoro",
                description: "Ative ou desative os sons reproduzidos durante a utilização da plataforma",
                side: "left",
                align: "start"
            }
        },

        {
            element: '[aria-label="advanced-container"]',
            popover: {
                title: "Modo avançado",
                description: "Ative ou desative o modo avançado",
                side: "left",
                align: "start"
            }
        }
    ]);

    driverObj.drive();
}