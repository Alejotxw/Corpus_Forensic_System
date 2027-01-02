# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend completo: ya permite listar, buscar, filtrar y crear casos; falta guardar en Firestore)**

**Como** custodio o analista forense
**Quiero** crear, consultar, actualizar y cerrar casos
**Para** mantener el expediente persistente y vincular evidencias y actividades.

## Criterios de Aceptación

### Escenario: Modelado del caso
**Dado** que se registra un caso desde el formulario existente
**Cuando** se transforma el formulario con `CaseModel`
**Entonces** se generan identificador, código, título, analista, equipo, plataforma, fecha y estado mediante `fromMap()` y `toMap()`.

### Escenario: Repositorio de casos
**Dado** que se abre la pantalla de casos
**Cuando** se utilizan los métodos de `CaseRepository`
**Entonces** los casos se crean, consultan, actualizan y cierran en Firestore sin modificar las vistas.

### Escenario: Integración frontend
**Dado** que el frontend ya muestra filtros y estados vacíos
**Cuando** se reemplaza `localStorage` por el repositorio
**Entonces** se conservan las búsquedas visuales, pero los resultados provienen de Firebase.

### Escenario: Cierre del caso
**Dado** que el caso cambia a estado cerrado
**Cuando** intenta registrarse una ingesta posterior
**Entonces** la API rechaza la operación y registra el intento denegado.
