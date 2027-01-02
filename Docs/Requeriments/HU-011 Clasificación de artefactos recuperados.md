# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend parcial: muestra Persistente, Recuperable y Perdido; falta edición persistente y clasificación completa)**

**Como** analista forense
**Quiero** clasificar artefactos por plataforma, categoría y estado
**Para** diferenciar rastros disponibles, recuperables y no localizados.

## Criterios de Aceptación

### Escenario: Clasificación persistente
**Dado** que un artefacto fue ingerido
**Cuando** se modifica su categoría o estado
**Entonces** `ArtifactModel` guarda plataforma, categoría, estado, caso, origen y fecha UTC.

### Escenario: Filtros
**Dado** que existen artefactos clasificados
**Cuando** se filtra por plataforma, categoría o estado
**Entonces** `ArtifactRepository` devuelve únicamente los elementos que cumplen todos los criterios.

### Escenario: Historial de clasificación
**Dado** que cambia la clasificación
**Cuando** se persiste el cambio
**Entonces** se registra autor, fecha UTC y valor anterior o nuevo en auditoría.
