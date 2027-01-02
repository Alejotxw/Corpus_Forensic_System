# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend parcial: login visual existe; falta consumo de tokens y protección real de API)**

**Como** desarrollador del backend
**Quiero** validar tokens de Firebase en todas las rutas protegidas
**Para** aplicar denegación por defecto antes de ejecutar la lógica de negocio.

## Criterios de Aceptación

### Escenario: Middleware de autenticación
**Dado** que llega una solicitud
**Cuando** la ruta está protegida
**Entonces** el middleware valida el token mediante Firebase Admin SDK antes de invocar servicios o repositorios.

### Escenario: Solicitud inválida
**Dado** que falta el token o expiró
**Cuando** se recibe la solicitud
**Entonces** Express devuelve rechazo autorizado y no ejecuta persistencia.

### Escenario: Endpoint de salud
**Dado** que se consulta `/api/salud`
**Cuando** no existe autenticación
**Entonces** sigue disponible sin exponer datos protegidos.
