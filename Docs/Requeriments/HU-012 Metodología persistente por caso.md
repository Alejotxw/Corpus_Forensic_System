# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend completo: las cinco fases permiten marcar tareas; falta guardar responsable, evidencias y fecha)**

**Como** analista forense
**Quiero** guardar el avance de la metodología por caso
**Para** justificar qué fases se realizaron y quién las completó.

## Criterios de Aceptación

### Escenario: Modelado de metodología
**Dado** que existen cinco fases con listas de tareas
**Cuando** se serializan
**Entonces** `MethodologyPhaseModel` y `MethodologyItemModel` usan `fromMap()` y `toMap()`.

### Escenario: Repositorio de metodología
**Dado** que el usuario cambia una tarea
**Cuando** se llama a `MethodologyRepository`
**Entonces** el estado se persiste asociado al caso y al usuario.

### Escenario: Compleción justificable
**Dado** que una fase se marca como completada
**Cuando** no tiene responsable o evidencia
**Entonces** la API exige responsable y evidencia o justificación antes de aceptar la completitud.
