## Requerimientos funcionales

- RF-01: Autenticación de usuarios.
- RF-02: Gestión de roles y permisos.
- RF-03: Registro de casos forenses.
- RF-04: Asignación de analistas a un caso.
- RF-05: Registro de cadena de custodia.
- RF-06: Ingesta de paquetes de evidencia.
- RF-07: Cálculo y registro de hashes criptográficos.
- RF-08: Verificación de integridad por contraste de hashes.
- RF-09: Gestión de la matriz de artefactos.
- RF-10: Clasificación de artefactos recuperados.
- RF-11: Seguimiento de la metodología de recuperación.
- RF-12: Extracción de artefactos desde paquetes ingeridos.
- RF-13: Inventario de modelos y manifiestos.
- RF-14: Reconstrucción de línea de tiempo.
- RF-15: Correlación de eventos entre fuentes.
- RF-16: Búsqueda y filtrado de hallazgos.
- RF-17: Registro de hallazgos y anotaciones del analista.
- RF-18: Bitácora de auditoría.
- RF-19: Generación de reportes forenses.
- RF-20: Exportación de evidencias, manifiestos y reportes.

## Requerimientos no funcionales

- RNF-01: Integridad criptográfica de evidencias.
- RNF-02: Registros de custodia y auditoría de solo anexado.
- RNF-03: Preservación de la evidencia original ingresada.
- RNF-04: Denegación por defecto en la API Express.
- RNF-05: Reglas de seguridad Firebase con denegación inicial.
- RNF-06: Mínimo privilegio y secretos fuera del repositorio.
- RNF-07: Cifrado en tránsito.
- RNF-08: Cifrado en reposo.
- RNF-09: Protección de claves y material criptográfico.
- RNF-10: Rendimiento de consultas operativas.
- RNF-11: Rendimiento de ingesta y cálculo de hashes.
- RNF-12: Disponibilidad y manejo de fallos de Firebase.
- RNF-13: Trazabilidad temporal en UTC.
- RNF-14: Conservación de la marca temporal original.
- RNF-15: Mantenibilidad por módulos y capas.
- RNF-16: Configuración, documentación y entornos separados.
- RNF-17: Auditabilidad, repetibilidad y justificabilidad.
- RNF-18: Alineación con ISO/IEC 27037 y NIST SP 800-86.
- RNF-19: Confidencialidad y aislamiento por caso.
- RNF-20: Retención y recuperabilidad de registros forenses.