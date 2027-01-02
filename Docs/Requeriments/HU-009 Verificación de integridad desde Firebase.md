# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend completo: ejemplos, carga local y comparación funcionan; falta comparar contra el archivo almacenado y registrar en backend)**

**Como** analista o custodio
**Quiero** verificar una evidencia contra su hash de referencia
**Para** detectar coincidencias o alteraciones y dejar constancia del resultado.

## Criterios de Aceptación

### Escenario: Integración con el repositorio
**Dado** que se selecciona un artefacto
**Cuando** se solicita comparar
**Entonces** la UI llama a `IntegrityRepository.verify()` y recibe un resultado normalizado.

### Escenario: Coincidencia
**Dado** que el archivo recalculado tiene el mismo SHA-256
**Cuando** se completa la comparación
**Entonces** se registra coincidencia con fecha UTC, usuario y objeto verificado.

### Escenario: Discrepancia
**Dado** que los hashes difieren
**Cuando** se completa la comparación
**Entonces** se muestra “No coincide” y se crea asiento en custodia y auditoría.
