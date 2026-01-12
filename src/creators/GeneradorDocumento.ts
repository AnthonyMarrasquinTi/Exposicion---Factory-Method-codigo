import { Documento } from '../products/Documento';

export abstract class GeneradorDocumento {
  abstract crearDocumento(contenido?: string): Documento;

  procesarDocumento(contenido?: string): void {
    const documento: Documento = this.crearDocumento(contenido);
    documento.generar();
  }

  abstract obtenerNombreGenerador(): string;
}

