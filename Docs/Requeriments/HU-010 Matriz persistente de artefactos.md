# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend completo: tabla, filtros y escenarios existen con datos de ejemplo; falta cargar y actualizar desde Firestore)**

**Como** analista forense
**Quiero** consultar y administrar la matriz de artefactos
**Para** identificar plataforma, ubicación, formato y valor forense de cada evidencia.

## Criterios de Aceptación

### Escenario: Modelado de artefacto
**Dado** que se crea una entrada de la matriz
**Cuando** se serializa el objeto
**Entonces** `ArtifactModel` incluye plataforma, tipo, ruta, formato, valor forense, caso y estado mediante `fromMap()` y `toMap()`.

### Escenario: Repositorio de matriz
**Dado** que la vista de matriz solicita datos
**Cuando** llama a `ArtifactRepository`
**Entonces** el repositorio filtra por caso y plataforma y devuelve los artefactos autorizados.

### Escenario: Integración visual
**Dado** que el frontend ya muestra plataforma, volatilidad y herramienta
**Cuando** los datos pasan a Firestore
**Entonces** se conservan las columnas y estados existentes sin cambiar su presentación.
