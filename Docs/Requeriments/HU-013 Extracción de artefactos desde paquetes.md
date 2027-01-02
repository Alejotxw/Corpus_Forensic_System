# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend pendiente: falta vista de carga y resultados; reutilizar matriz y detalle de artefactos)**

**Como** sistema forense
**Quiero** extraer y normalizar artefactos de los paquetes ingeridos
**Para** listar logs, manifiestos, conversaciones e historiales consultables sin modificar la fuente.

## Criterios de Aceptación

### Escenario: Modelado del artefacto extraído
**Dado** que un parser procesa un archivo
**Cuando** crea el resultado
**Entonces** `ExtractedArtifactModel` conserva origen, ruta interna, tipo, hash fuente y caso mediante `fromMap()` y `toMap()`.

### Escenario: Procesamiento modular
**Dado** que existen formatos de Ollama y LM Studio
**Cuando** se ejecuta `ArtifactExtractor`
**Entonces** cada parser normaliza su salida y conserva una referencia al paquete original.

### Escenario: Formato no soportado
**Dado** que se encuentra un formato desconocido
**Cuando** finaliza la extracción
**Entonces** el paquete permanece registrado y se comunica explícitamente qué archivo no pudo procesarse.
