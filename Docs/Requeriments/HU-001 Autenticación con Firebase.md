# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend completo: faltan autenticación real y persistencia Firebase)**

**Como** usuario autorizado de Corpus Forensic System
**Quiero** iniciar sesión y crear mi cuenta mediante Firebase Authentication
**Para** acceder al sistema con una identidad verificable y proteger la información forense.

## Criterios de Aceptación

### Escenario: Serialización y Modelado de datos
**Dado** que la pantalla de login y registro ya recopila nombre, correo y contraseña
**Cuando** se crea el modelo `UserAccount`
**Entonces** el modelo debe implementar `fromMap()` y `toMap()` para Firebase Authentication y los perfiles de usuario.

### Escenario: Inicio de sesión
**Dado** que el usuario envía credenciales válidas
**Cuando** la interfaz llama al `AuthRepository`
**Entonces** Firebase autentica al usuario y devuelve el perfil asociado sin leer la base de datos directamente desde la UI.

### Escenario: Registro de cuenta
**Dado** que el usuario completa el formulario de registro
**Cuando** se ejecuta el flujo de creación
**Entonces** se crea la identidad en Firebase Authentication y el perfil inicial en Firestore respetando la validación actual del frontend.

### Escenario: Cierre de sesión
**Dado** que el usuario autenticado solicita salir
**Cuando** se ejecuta `logout()`
**Entonces** se elimina la sesión local y se protege el acceso a las rutas del workspace.
