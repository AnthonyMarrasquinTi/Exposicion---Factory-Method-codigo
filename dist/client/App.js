"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.App = void 0;
class App {
    static ejecutarGeneracion(generador, contenido) {
        generador.procesarDocumento(contenido);
    }
    static crearDocumento(generador, contenido) {
        return generador.crearDocumento(contenido);
    }
}
exports.App = App;
