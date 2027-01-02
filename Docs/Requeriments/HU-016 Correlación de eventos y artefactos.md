# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend pendiente: añadir vínculos desde el detalle de matriz o una sección nueva sin alterar el estilo existente)**

**Como** analista forense
**Quiero** vincular eventos y artefactos entre fuentes
**Para** justificar hallazgos con relaciones verificables.

## Criterios de Aceptación

### Escenario: Modelado de correlación
**Dado** que se relacionan dos o más objetos
**Cuando** se guarda la correlación
**Entonces** `CorrelationModel` incluye objetos, autor, justificación y fecha UTC mediante `fromMap()` y `toMap()`.

### Escenario: Navegación bidireccional
**Dado** que existe una correlación
**Cuando** se consulta cualquiera de sus elementos
**Entonces** el repositorio permite ver las relaciones asociadas.

### Escenario: Justificación
**Dado** que se crea una relación
**Cuando** falta la justificación
**Entonces** se rechaza la operación y no queda una correlación anónima.
