"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeneradorDocumento = void 0;
class GeneradorDocumento {
    procesarDocumento(contenido) {
        const documento = this.crearDocumento(contenido);
        documento.generar();
    }
}
exports.GeneradorDocumento = GeneradorDocumento;
