# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend parcial: casos y matriz tienen filtros locales; falta búsqueda global de texto, hash y rango UTC)**

**Como** analista o auditor
**Quiero** buscar artefactos, eventos y hallazgos dentro de un caso
**Para** localizar evidencia específica sin alterar el contenido original.

## Criterios de Aceptación

### Escenario: Filtro compuesto
**Dado** que se ingresan texto, plataforma, tipo, rango temporal, hash o estado
**Cuando** se llama al repositorio de búsqueda
**Entonces** solo devuelve elementos pertenecientes al caso autorizado.

### Escenario: Estado sin resultados
**Dado** que no existen coincidencias
**Cuando** termina la consulta
**Entonces** la UI informa explícitamente que no hubo resultados.

### Escenario: Prueba con mocks
**Dado** que se ejecuta una prueba
**Cuando** se usa un repositorio simulado
**Entonces** el filtrado puede verificarse sin consultar Firestore.
