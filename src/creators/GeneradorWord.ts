import { GeneradorDocumento } from './GeneradorDocumento';
import { Documento } from '../products/Documento';
import { WordDocumento } from '../products/WordDocumento';

export class GeneradorWord extends GeneradorDocumento {
  private nombreArchivo: string;
  private plantilla: string;

  constructor(nombreArchivo: string = 'documento.docx', plantilla: string = 'Plantilla Estándar') {
    super();
    this.nombreArchivo = nombreArchivo;
    this.plantilla = plantilla;
  }

  crearDocumento(contenido?: string): Documento {
    return new WordDocumento(contenido, this.nombreArchivo, this.plantilla);
  }

  obtenerNombreGenerador(): string {
    return 'GeneradorWord';
  }
}

