# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend parcial: la custodia muestra línea de tiempo; falta línea de eventos forenses general y filtros UTC)**

**Como** analista forense
**Quiero** reconstruir una línea de tiempo normalizada por caso
**Para** correlacionar descargas, consultas, conversaciones y borrados.

## Criterios de Aceptación

### Escenario: Modelado temporal
**Dado** que se extrae un evento
**Cuando** se transforma en modelo
**Entonces** `TimelineEventModel` conserva marca original, formato o zona de origen y marca UTC mediante `fromMap()` y `toMap()`.

### Escenario: Repositorio de línea de tiempo
**Dado** que se abre un caso
**Cuando** se consultan sus eventos
**Entonces** `TimelineRepository` los devuelve ordenados por UTC y filtrables por rango.

### Escenario: Trazabilidad del origen
**Dado** que se selecciona un evento
**Cuando** se muestra su detalle
**Entonces** indica fuente, artefacto de origen y valor temporal original.
