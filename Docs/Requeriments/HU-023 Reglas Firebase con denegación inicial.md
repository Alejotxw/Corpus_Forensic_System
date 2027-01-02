# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend no requiere cambios visuales: solo se integra seguridad sobre los datos existentes)**

**Como** administrador de seguridad
**Quiero** configurar reglas Firebase de denegación por defecto
**Para** impedir acceso directo a evidencias, hashes, custodia y auditoría.

## Criterios de Aceptación

### Escenario: Denegación inicial
**Dado** que un cliente accede a Firestore o Storage sin permiso
**Cuando** no coincide una regla explícita
**Entonces** Firebase deniega la operación.

### Escenario: Escrituras centralizadas
**Dado** que se crea o modifica un registro sensible
**Cuando** se intenta escribir desde el cliente
**Entonces** las reglas impiden la escritura directa y la operación debe pasar por Express y Admin SDK.

### Escenario: Acceso por caso
**Dado** que un usuario autorizado solicita datos
**Cuando** está asignado al caso o tiene rol de supervisión o auditoría
**Entonces** las reglas permiten únicamente los recursos autorizados.
