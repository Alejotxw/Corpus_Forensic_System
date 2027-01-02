# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend completo en estructura visual: falta modelar roles reales y autorización de la API)**

**Como** administrador de Corpus Forensic System
**Quiero** asignar y validar roles
**Para** limitar cada acción según las responsabilidades de Administrador, Custodio, Analista y Auditor.

## Criterios de Aceptación

### Escenario: Modelado de usuario y rol
**Dado** que existe un usuario autenticado
**Cuando** se carga su perfil
**Entonces** el modelo `UserProfile` expone identificador, nombre, correo y rol mediante `fromMap()` y `toMap()`.

### Escenario: Implementación del repositorio de roles
**Dado** que la API necesita consultar permisos
**Cuando** se crea `UserRepository`
**Entonces** encapsula consultas de perfiles y asignaciones sin que la UI acceda directamente a Firebase.

### Escenario: Autorización por rol
**Dado** que un usuario intenta ejecutar una operación
**Cuando** el backend valida su token y rol
**Entonces** permite solo las acciones autorizadas y registra una denegación si el rol no corresponde.
