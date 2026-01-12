"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const GeneradorPDF_1 = require("./creators/GeneradorPDF");
const GeneradorWord_1 = require("./creators/GeneradorWord");
const App_1 = require("./client/App");
function main() {
    const generadorPDF = new GeneradorPDF_1.GeneradorPDF('informe_2024.pdf');
    App_1.App.ejecutarGeneracion(generadorPDF, 'Este es el contenido del informe anual 2024. Incluye análisis financiero y proyecciones.');
    const generadorWord = new GeneradorWord_1.GeneradorWord('propuesta_comercial.docx', 'Plantilla Corporativa');
    App_1.App.ejecutarGeneracion(generadorWord, 'Propuesta comercial para el cliente. Incluye servicios, precios y condiciones.');
}
main();
