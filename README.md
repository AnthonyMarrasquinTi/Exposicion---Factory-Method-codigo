# Sistema de Generación de Documentos - Patrón Factory Method

Sistema de producción para generar documentos en diferentes formatos (PDF, Word) utilizando el patrón Factory Method en TypeScript.

## 📋 Descripción

Este proyecto implementa un sistema real de generación de documentos que demuestra el patrón Factory Method. El sistema permite crear documentos en diferentes formatos sin que el código cliente dependa de clases concretas.

## 🏗️ Estructura del Proyecto

```
src/
 ├── products/                    # Productos
 │    ├── Documento.ts            # Interfaz de Producto
 │    ├── PDFDocumento.ts         # Producto Concreto
 │    └── WordDocumento.ts        # Producto Concreto
 │
 ├── creators/                    # Creadores
 │    ├── GeneradorDocumento.ts   # Creator Abstracto
 │    ├── GeneradorPDF.ts         # Creator Concreto
 │    └── GeneradorWord.ts        # Creator Concreto
 │
 ├── client/                      # Cliente
 │    └── App.ts                  # Uso del patrón
 │
 └── main.ts                      # Punto de entrada
```

## 🚀 Instalación y Ejecución

### Instalación de dependencias

```bash
npm install
```

### Compilación

```bash
npm run build
```

o ejecutar directamente:

```bash
tsc
```

### Ejecución

```bash
npm start
```

o ejecutar directamente:

```bash
node dist/main.js
```

## 📝 Configuración TypeScript

El proyecto está configurado con `tsconfig.json`:

- **target**: ES2020
- **module**: commonjs
- **rootDir**: ./src
- **outDir**: ./dist
- **strict**: true

## ✨ Características

- ✅ Sistema de generación de documentos totalmente funcional
- ✅ Patrón Factory Method implementado correctamente
- ✅ Principio Abierto/Cerrado (OCP) mantenido
- ✅ Salida detallada del proceso de generación en español
- ✅ TypeScript con configuración estricta
- ✅ Sin dependencias externas (solo Node.js)

## 📊 Salida Esperada

Al ejecutar el programa, verá el proceso detallado de generación de documentos:

```
Inicio del proceso de generación del documento
Validación del tipo de documento solicitado
Tipo de documento confirmado: PDF
Inicialización del generador correspondiente
Carga de configuración del sistema
...
Finalización exitosa del proceso
```

### Ejecución

```bash
npm start
```

O directamente con ts-node:

```bash
npx ts-node src/main.ts
```

## 📚 Componentes del Patrón

### 1. Product (Producto Abstracto)
- **Documento**: Interfaz que define el contrato común para todos los documentos

### 2. ConcreteProduct (Productos Concretos)
- **PDFDocumento**: Implementación para documentos PDF
- **WordDocumento**: Implementación para documentos Word

### 3. Creator (Creador Abstracto)
- **GeneradorDocumento**: Clase abstracta que declara el Factory Method `crearDocumento()`

### 4. ConcreteCreator (Creadores Concretos)
- **GeneradorPDF**: Crea instancias de PDFDocumento
- **GeneradorWord**: Crea instancias de WordDocumento

## 💡 Cómo Funciona

1. El código cliente (`App.ts`) trabaja con la abstracción `GeneradorDocumento`
2. Cuando necesita un documento, llama a `procesarDocumento()` o `crearDocumento()`
3. El Creator concreto (PDF o Word) crea la instancia apropiada
4. El cliente usa el documento sin conocer su tipo concreto

## 🔄 Extensibilidad

Para agregar un nuevo tipo de documento (por ejemplo, Excel):

1. Crear `ExcelDocumento` que implemente `Documento`
2. Crear `GeneradorExcel` que extienda `GeneradorDocumento`
3. ¡Listo! El código cliente funciona sin cambios

## 📖 Referencias

- [Refactoring.Guru - Factory Method](https://refactoring.guru/design-patterns/factory-method)
- [Design Patterns: Elements of Reusable Object-Oriented Software](https://en.wikipedia.org/wiki/Design_Patterns)

## 📝 Licencia

MIT

