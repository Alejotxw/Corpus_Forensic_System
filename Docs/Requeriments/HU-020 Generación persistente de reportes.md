# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend completo: vista previa y resumen funcionan con datos locales; falta construir el reporte desde Firebase)**

**Como** analista forense
**Quiero** generar el reporte de un caso con evidencia trazable
**Para** comunicar alcance, metodología, hallazgos, custodia e integridad.

## Criterios de Aceptación

### Escenario: Modelo de reporte
**Dado** que se genera un reporte
**Cuando** se persiste
**Entonces** `ReportModel` incluye caso, alcance, metodología, evidencias, hashes, custodia, hallazgos confirmados y limitaciones mediante `fromMap()` y `toMap()`.

### Escenario: Construcción desde repositorios
**Dado** que se abre la pantalla de reportes
**Cuando** se solicita generar
**Entonces** `ReportRepository` obtiene datos mediante los repositorios especializados y no consulta colecciones directamente desde la UI.

### Escenario: Reporte sin hallazgos
**Dado** que el caso no tiene hallazgos confirmados
**Cuando** se genera el reporte
**Entonces** el informe deja la condición explícita y conserva las demás secciones.
