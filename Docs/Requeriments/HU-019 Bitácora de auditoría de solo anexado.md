# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend parcial: el dashboard muestra actividad de ejemplo; falta bitácora persistente y consulta por filtros)**

**Como** auditor o administrador
**Quiero** consultar una bitácora completa de acciones forenses
**Para** reconstruir autenticaciones, cambios, verificaciones, consultas y exportaciones.

## Criterios de Aceptación

### Escenario: Modelado de auditoría
**Dado** que ocurre una acción relevante
**Cuando** se genera el asiento
**Entonces** `AuditEntryModel` guarda usuario, acción, objeto, resultado y fecha UTC mediante `fromMap()` y `toMap()`.

### Escenario: Repositorio de auditoría
**Dado** que un auditor consulta el historial
**Cuando** usa `AuditRepository`
**Entonces** puede filtrar por caso, usuario y rango UTC sin capacidad de modificar asientos.

### Escenario: Solo anexado
**Dado** que existe un asiento
**Cuando** un usuario intenta editarlo o eliminarlo
**Entonces** la API y las reglas Firebase rechazan la operación.
