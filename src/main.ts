import { GeneradorDocumento } from './creators/GeneradorDocumento';
import { GeneradorPDF } from './creators/GeneradorPDF';
import { GeneradorWord } from './creators/GeneradorWord';
import { App } from './client/App';

function main(): void {
  const generadorPDF: GeneradorDocumento = new GeneradorPDF('informe_2024.pdf');
  App.ejecutarGeneracion(
    generadorPDF,
    'Este es el contenido del informe anual 2024. Incluye análisis financiero y proyecciones.'
  );

  const generadorWord: GeneradorDocumento = new GeneradorWord(
    'propuesta_comercial.docx',
    'Plantilla Corporativa'
  );
  App.ejecutarGeneracion(
    generadorWord,
    'Propuesta comercial para el cliente. Incluye servicios, precios y condiciones.'
  );
}

main();

