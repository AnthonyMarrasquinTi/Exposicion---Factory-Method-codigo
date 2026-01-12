import { GeneradorDocumento } from './GeneradorDocumento';
import { Documento } from '../products/Documento';
import { PDFDocumento } from '../products/PDFDocumento';

export class GeneradorPDF extends GeneradorDocumento {
  private nombreArchivo: string;

  constructor(nombreArchivo: string = 'documento.pdf') {
    super();
    this.nombreArchivo = nombreArchivo;
  }

  crearDocumento(contenido?: string): Documento {
    return new PDFDocumento(contenido, this.nombreArchivo);
  }

  obtenerNombreGenerador(): string {
    return 'GeneradorPDF';
  }
}

