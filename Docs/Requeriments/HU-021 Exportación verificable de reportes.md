# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend completo para CSV y impresión PDF: falta empaquetar en backend y registrar hash de exportación)**

**Como** analista, custodio o auditor autorizado
**Quiero** exportar reportes, manifiestos y custodia
**Para** entregar un paquete verificable y auditable.

## Criterios de Aceptación

### Escenario: Registro de exportación
**Dado** que se solicita una exportación
**Cuando** se completa el paquete
**Entonces** `ExportRecordModel` guarda usuario, fecha UTC, objetos exportados y hash del paquete mediante `fromMap()` y `toMap()`.

### Escenario: Contenido del paquete
**Dado** que el usuario exporta un caso
**Cuando** se genera el entregable
**Entonces** incluye reporte y manifiesto SHA-256 y conserva las funcionalidades CSV y PDF existentes.

### Escenario: Trazabilidad
**Dado** que se descarga el paquete
**Cuando** finaliza la operación
**Entonces** se crean asientos en custodia y auditoría con el identificador y hash de exportación.
