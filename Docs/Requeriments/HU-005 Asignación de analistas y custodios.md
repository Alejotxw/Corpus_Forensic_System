# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend pendiente: requiere mostrar responsables asignados en el listado y el detalle)**

**Como** administrador o custodio
**Quiero** asignar analistas y custodios a un caso
**Para** controlar qué usuarios pueden consultar y modificar el expediente.

## Criterios de Aceptación

### Escenario: Persistencia de asignaciones
**Dado** que se seleccionan uno o más usuarios
**Cuando** se persisten las asignaciones
**Entonces** `CaseAssignmentModel` guarda caso, usuario, rol, autor y fecha UTC mediante `toMap()` y `fromMap()`.

### Escenario: Restricción de acceso
**Dado** que un analista no está asignado
**Cuando** solicita el caso
**Entonces** la API devuelve denegación y no expone archivos, hashes ni hallazgos.

### Escenario: Auditoría del cambio
**Dado** que se modifica una asignación
**Cuando** se confirma el cambio
**Entonces** se crea un asiento con usuario, fecha UTC, caso y asignación afectada.
