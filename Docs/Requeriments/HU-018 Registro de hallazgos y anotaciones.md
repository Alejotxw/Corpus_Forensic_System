# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend pendiente: añadir hallazgos sin reemplazar la metodología ni reportes existentes)**

**Como** analista forense
**Quiero** registrar hallazgos vinculados a evidencias o eventos
**Para** documentar interpretaciones sin modificar los artefactos originales.

## Criterios de Aceptación

### Escenario: Modelado del hallazgo
**Dado** que se crea una anotación
**Cuando** se persiste
**Entonces** `FindingModel` incluye título, descripción, soportes, autor, fecha UTC y estado mediante `fromMap()` y `toMap()`.

### Escenario: Confirmación con soporte
**Dado** que el analista confirma un hallazgo
**Cuando** no hay artefacto o evento asociado
**Entonces** la API rechaza la confirmación.

### Escenario: Descarte justificable
**Dado** que se descarta un hallazgo
**Cuando** se registra
**Entonces** se exige justificación y se conserva el historial de cambios.
