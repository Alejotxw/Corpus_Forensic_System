# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend completo en cálculo local: falta persistir el hash de referencia y la metadata en Firebase)**

**Como** sistema forense
**Quiero** calcular y registrar SHA-256 al ingresar evidencia
**Para** establecer una referencia de integridad que no pueda sustituirse durante una verificación.

## Criterios de Aceptación

### Escenario: Modelado del hash
**Dado** que se procesa un archivo
**Cuando** se crea el registro de integridad
**Entonces** `HashRecordModel` almacena algoritmo, hash original, objeto, fecha UTC y usuario mediante `fromMap()` y `toMap()`.

### Escenario: Repositorio de integridad
**Dado** que el backend recibe el paquete
**Cuando** llama a `IntegrityRepository`
**Entonces** calcula SHA-256 una vez y persiste el valor como referencia original.

### Escenario: Preservación del valor original
**Dado** que se realiza una nueva verificación
**Cuando** se calcula otro hash
**Entonces** el resultado se registra como verificación y el hash original permanece sin cambios.
