# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend pendiente: no existe carga de paquete; puede reutilizarse la vista de matriz y custodia)**

**Como** custodio o analista
**Quiero** cargar paquetes de evidencia asociados a un caso
**Para** conservar una copia trabajable y sus metadatos forenses.

## Criterios de Aceptación

### Escenario: Modelado del paquete
**Dado** que se carga un archivo
**Cuando** se crea su metadato
**Entonces** `EvidencePackageModel` incluye nombre original, tamaño, caso, usuario, fecha UTC y ubicación mediante `fromMap()` y `toMap()`.

### Escenario: Carga y persistencia
**Dado** que el usuario selecciona un paquete
**Cuando** llama a `EvidenceRepository.upload()`
**Entonces** el backend carga el archivo a Firebase Storage y los metadatos a Firestore.

### Escenario: Progreso de carga
**Dado** que el paquete puede ocupar hasta 100 MB
**Cuando** se realiza la carga
**Entonces** la interfaz puede mostrar progreso o finalización y no bloquea la consulta de otros casos autorizados.

### Escenario: Fallo controlado
**Dado** que falla Storage o Firestore
**Cuando** la operación no puede completarse
**Entonces** se marca como fallida y no queda un paquete sin metadatos ni hash asociados.
