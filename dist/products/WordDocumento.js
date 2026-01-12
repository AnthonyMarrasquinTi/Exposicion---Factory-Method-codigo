"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WordDocumento = void 0;
class WordDocumento {
    constructor(contenido = '', nombreArchivo = 'documento.docx', plantilla = 'Plantilla Estándar') {
        this.contenido = contenido;
        this.nombreArchivo = nombreArchivo;
        this.plantilla = plantilla;
    }
    generar() {
        console.log("==============================================");
        console.log("INICIO DEL PROCESO DE GENERACIÓN DE DOCUMENTO");
        console.log("==============================================");
        console.log("Verificando solicitud de generación");
        console.log("Tipo de documento seleccionado: Word");
        console.log("Inicializando generador de documentos Word");
        console.log("Cargando plantilla del documento");
        console.log("Configurando metadatos del archivo");
        console.log("Preparando estructura del documento");
        console.log("Insertando encabezados y contenido");
        console.log("Aplicando formato de texto");
        console.log("Escribiendo contenido en el archivo");
        console.log("Creando archivo de salida");
        console.log("Archivo generado correctamente: propuesta_comercial.docx");
        console.log("Cerrando flujo de escritura");
        console.log("Liberando recursos del sistema");
        console.log("==============================================");
        console.log("PROCESO FINALIZADO CORRECTAMENTE");
        console.log("==============================================");
    }
    obtenerTipo() {
        return 'Word';
    }
}
exports.WordDocumento = WordDocumento;
