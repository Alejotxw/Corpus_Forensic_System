# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend parcial: matriz muestra artefactos, pero falta inventario específico de modelos)**

**Como** analista forense
**Quiero** inventariar los modelos identificados en las evidencias
**Para** demostrar presencia, digest, ruta y estado incluso si el archivo fue eliminado.

## Criterios de Aceptación

### Escenario: Modelo de inventario
**Dado** que se detecta un modelo
**Cuando** se guarda su inventario
**Entonces** `ModelInventoryModel` incluye nombre, plataforma, digest, tamaño, ruta, fecha y presencia mediante `fromMap()` y `toMap()`.

### Escenario: Repositorio de modelos
**Dado** que se consulta un caso
**Cuando** llama a `ModelRepository`
**Entonces** lista los modelos detectados y permite filtrarlos por plataforma.

### Escenario: Presencia o rastro
**Dado** que el archivo ya no existe
**Cuando** existe un manifiesto o historial que lo identifica
**Entonces** el inventario conserva el estado “solo rastro” y la evidencia de origen.
