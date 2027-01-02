# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend parcial: la UI muestra estados locales; faltan indicadores reales de carga, error y reintento)**

**Como** usuario del sistema
**Quiero** recibir resultados consistentes ante fallos o cargas lentas
**Para** no interpretar una operación incompleta como exitosa.

## Criterios de Aceptación

### Escenario: Manejo de fallos Firebase
**Dado** que falla Auth, Firestore o Storage
**Cuando** se ejecuta una operación
**Entonces** se informa el fallo y no se confirma una ingesta, verificación o exportación incompleta.

### Escenario: Consulta interactiva
**Dado** que un caso contiene hasta 1 000 eventos o artefactos
**Cuando** se realizan consultas operativas
**Entonces** el percentil 95 responde en 3 segundos o menos en laboratorio.

### Escenario: Prueba de repositorios
**Dado** que se simula una excepción de Firebase
**Cuando** se ejecutan pruebas
**Entonces** se verifica que no queden registros parciales ni respuestas falsas de éxito.
