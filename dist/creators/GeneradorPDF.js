"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeneradorPDF = void 0;
const GeneradorDocumento_1 = require("./GeneradorDocumento");
const PDFDocumento_1 = require("../products/PDFDocumento");
class GeneradorPDF extends GeneradorDocumento_1.GeneradorDocumento {
    constructor(nombreArchivo = 'documento.pdf') {
        super();
        this.nombreArchivo = nombreArchivo;
    }
    crearDocumento(contenido) {
        return new PDFDocumento_1.PDFDocumento(contenido, this.nombreArchivo);
    }
    obtenerNombreGenerador() {
        return 'GeneradorPDF';
    }
}
exports.GeneradorPDF = GeneradorPDF;
