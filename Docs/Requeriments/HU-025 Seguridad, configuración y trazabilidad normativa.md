# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend existente: conservar el alcance actual sin incorporar adquisición en vivo ni mostrar secretos)**

**Como** equipo responsable de Corpus Forensic System
**Quiero** configurar entornos, secretos y trazabilidad conforme a ISO/IEC 27037 y NIST SP 800-86
**Para** operar con separación de entornos y sin exponer información forense.

## Criterios de Aceptación

### Escenario: Configuración externa
**Dado** que el backend necesita puerto, CORS y Firebase
**Cuando** inicia la aplicación
**Entonces** carga variables de entorno y usa proyectos separados para desarrollo y producción.

### Escenario: Protección de secretos
**Dado** que se usa Firebase Admin SDK
**Cuando** se ejecuta o registra una operación
**Entonces** las credenciales permanecen fuera del repositorio y ningún log, reporte o respuesta expone tokens o claves.

### Escenario: Marcas temporales UTC
**Dado** que se crea cualquier registro del sistema
**Cuando** se persiste
**Entonces** las marcas generadas usan ISO 8601 UTC y las marcas originales de artefactos conservan su formato de origen.

### Escenario: Alcance forense
**Dado** que se documenta o demuestra el sistema
**Cuando** se explica la adquisición
**Entonces** se declara expresamente que trabaja sobre paquetes importados y copias preservadas, nunca sobre adquisición en vivo.
