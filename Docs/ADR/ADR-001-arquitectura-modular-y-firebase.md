# ADR-001: Arquitectura modular y persistencia con Firebase

- **Estado:** Aceptada como arquitectura objetivo; implementación pendiente.
- **Fecha:** 2027-01-02
- **Responsables:** Equipo de Corpus Forensic System
- **Ámbito:** Arquitectura de aplicación, API y persistencia.

## Contexto

Corpus Forensic System cuenta con una interfaz web React y Vite que presenta los flujos principales de análisis forense. Actualmente, los datos de demostración se administran desde el estado del frontend y `localStorage`. El backend es un servidor Node.js/Express con una ruta de salud; no hay integración de Firebase Authentication, Firestore, Storage ni Firebase Admin SDK implementada.

La evolución debe conectar las vistas existentes con datos persistentes sin duplicar la interfaz ni permitir que el cliente modifique directamente registros sensibles. Además, el sistema debe sostener identidad verificable, autorización por rol y caso, preservación de la evidencia original, hashes, cadena de custodia y auditoría.

## Decisión

Adoptar como arquitectura objetivo una aplicación cliente-servidor con un backend Express organizado como monolito modular en capas:

1. **Cliente web:** React + TypeScript + Vite como SPA. Las vistas presentan los flujos y consumen servicios/repositorios cliente; no contienen acceso directo a la persistencia.
2. **API:** Node.js + Express como punto de entrada para operaciones de negocio. Las rutas protegidas validan el ID token de Firebase Authentication y autorizan la operación por rol y acceso al caso.
3. **Dominio y aplicación:** servicios que aplican las reglas de casos, ingesta, integridad, clasificación, metodología, custodia, auditoría, hallazgos, reportes y exportación.
4. **Modelos y repositorios:** modelos serializables con `fromMap()` y `toMap()` y repositorios que encapsulan las operaciones de datos y pueden sustituirse por mocks/fakes en pruebas.
5. **Firebase:** Firebase Authentication para identidad; Cloud Firestore para perfiles, casos y metadatos; Firebase Storage para paquetes y archivos de evidencia. El backend usa Firebase Admin SDK para operaciones privilegiadas.

Las escrituras de evidencia, hashes, custodia y auditoría se realizan a través del backend. Firestore y Storage deben aplicar reglas de denegación por defecto y no deben confiar en controles visuales del cliente como mecanismo de autorización.

## Alternativas consideradas

### Persistir todo en `localStorage`

Se descarta como solución de producción porque los datos quedan ligados al navegador, no hay autorización central por usuario/caso y no puede sostener una cadena de custodia compartida y auditable. Se conserva solo como mecanismo de demostración mientras se desarrolla la integración.

### Conectar el frontend directamente a Firestore y Storage

Se descarta para los recursos forenses sensibles porque permitiría que el cliente intente escribir evidencia, hashes, custodia o auditoría sin pasar por las reglas del dominio del servidor. Firebase puede usarse desde el cliente solo donde una decisión de seguridad lo permita explícitamente; las operaciones sensibles pasan por Express y Admin SDK.

### Usar una base de datos relacional

No se adopta en esta etapa. El catálogo de requisitos define Firebase Authentication, Firestore y Storage como persistencia objetivo, y el modelo de evidencia requiere integrar metadatos con archivos almacenados. Cambiar a una base relacional requeriría una nueva decisión arquitectónica.

### Adoptar microservicios

Se descarta por ahora. El alcance del proyecto se beneficia de un backend único, modular y desplegable de forma sencilla. La separación por capas y módulos permite extraer servicios en el futuro si hay una necesidad comprobada.

## Consecuencias

### Positivas

- Se mantiene la interfaz existente y se desacopla de la persistencia.
- La API centraliza autenticación, permisos y reglas del dominio.
- Firebase Authentication, Firestore y Storage cubren identidad, metadatos y archivos dentro de una misma plataforma.
- Los repositorios permiten pruebas unitarias sin una base de datos real.
- Los registros de custodia y auditoría pueden diseñarse como solo anexado y asociarse a usuarios y casos.

### Costos y riesgos

- La integración de Firebase, reglas, middleware de autenticación y repositorios aún debe implementarse y probarse.
- Firestore requiere diseñar colecciones, índices y consultas según los patrones de acceso por caso.
- La API debe manejar fallos parciales entre Storage y Firestore para no aparentar ingestas exitosas incompletas.
- Firebase Admin SDK requiere manejo seguro de credenciales, separación de entornos y mínimo privilegio.
- La carga, el cálculo de hashes y el procesamiento deben evitar bloquear la interfaz y conservar intacta la copia original.

## Requisitos relacionados

- **Historias de usuario:** HU-001 a HU-025 en [`../Requeriments/`](../Requeriments/).
- **Requerimientos funcionales:** autenticación, casos, custodia, ingesta, integridad, análisis y reportes.
- **Requerimientos no funcionales:** denegación por defecto, aislamiento por caso, solo anexado, UTC, preservación, manejo de fallos y mantenibilidad.
- **Arquitectura general:** [`../Documentation_Architecture.md`](../Documentation_Architecture.md).

## Estado de implementación

La decisión define la **arquitectura objetivo**, no el estado actual del código. A la fecha de este ADR, la interfaz y sus flujos de demostración están presentes; la persistencia se maneja localmente, el backend expone `/api/salud` y la integración Firebase descrita aquí está pendiente.

## Criterios para revisar esta decisión

Revisar este ADR si se decide cambiar Firebase por otro proveedor, permitir escrituras directas desde el cliente para datos forenses, dividir el backend en servicios independientes o incorporar una base relacional como persistencia principal.
