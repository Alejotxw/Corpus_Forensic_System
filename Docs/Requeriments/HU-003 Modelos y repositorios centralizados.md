# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Backend pendiente: esta tarea crea la arquitectura que reemplazará el acceso local de la UI)**

**Como** desarrollador de Corpus Forensic System
**Quiero** desacoplar Firebase de la interfaz mediante modelos y repositorios
**Para** centralizar la persistencia y hacer el código testeable y mantenible.

## Criterios de Aceptación

### Escenario: Serialización y modelado
**Dado** que se manejan casos, evidencias, custodia y hallazgos
**Cuando** se implementan sus clases de modelo
**Entonces** cada modelo incluye `fromMap()` y `toMap()` y conserva tipos, identificadores y marcas de tiempo.

### Escenario: Repositorios desacoplados
**Dado** que una función necesita datos persistidos
**Cuando** se crea el repositorio correspondiente
**Entonces** la UI solo llama a métodos de repositorio y nunca obtiene instancias directas de Firebase.

### Escenario: Pruebas unitarias
**Dado** que los repositorios usan abstracciones de acceso a datos
**Cuando** se ejecutan las pruebas
**Entonces** se pueden inyectar mocks sin levantar Firebase ni Storage reales.
