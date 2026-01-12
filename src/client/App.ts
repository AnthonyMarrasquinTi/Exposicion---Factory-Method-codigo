import { GeneradorDocumento } from '../creators/GeneradorDocumento';

export class App {
  static ejecutarGeneracion(generador: GeneradorDocumento, contenido?: string): void {
    generador.procesarDocumento(contenido);
  }

  static crearDocumento(generador: GeneradorDocumento, contenido?: string) {
    return generador.crearDocumento(contenido);
  }
}

