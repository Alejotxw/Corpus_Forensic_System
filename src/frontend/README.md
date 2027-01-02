# Forensia — Cuaderno digital forense

Sistema web interactivo para documentar el análisis forense de IA generativa local (Ollama y LM Studio). Incluye todas las vistas del flujo completo (Inicio, Iniciar sesión, Crear cuenta, Panel de laboratorio, Casos, Nuevo caso, Matriz de artefactos, Escenarios S1–S5, Cadena de custodia, Verificador de integridad SHA-256, Metodología y Reportes exportables en CSV y PDF).

## Requisitos

- Node.js 20 o superior
- `npm` o `pnpm`

## Cómo ejecutarlo en tu equipo

1. Descomprime el proyecto descargado y abre una terminal en la carpeta raíz.
2. Instala las dependencias:

```bash
npm install
```

(O con pnpm: `pnpm install`)

3. Inicia el servidor de desarrollo:

```bash
npm run dev
```

4. Abre la URL local que muestre Vite en la terminal (por ejemplo `http://localhost:8443`).

## Compilar para producción

```bash
npm run build
npm run preview
```

## Notas de funcionamiento

- Todos los cambios (nuevos casos, ediciones en cadena de custodia, eventos de línea de tiempo, verificación de metodología y registro de cuentas) se guardan automáticamente en `localStorage` del navegador.
- Puedes restablecer los datos iniciales en cualquier momento haciendo clic en el botón **Datos de ejemplo** en la barra superior.
- El **Verificador de integridad** permite probar archivos de ejemplo o calcular el hash **SHA-256 real** de cualquier archivo local directamente en el navegador mediante Web Crypto API sin subir archivos a ningún servidor.
- En **Reportes** puedes descargar la matriz del caso en **CSV** o generar el documento **PDF** mediante impresión.
