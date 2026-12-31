# Documentación de Arquitectura

## Visión General

El sistema web **Corpus Forensic System** es una plataforma orientada a la computación forense, diseñada para apoyar la identificación, clasificación, recuperación y trazabilidad de artefactos digitales generados por plataformas de inteligencia artificial generativa local (como Ollama, LM Studio y entornos relacionados), así como la gestión de su matriz de artefactos y metodología de recuperación.

El sistema utiliza una arquitectura **cliente-servidor**, estructurada como un **monolito modular en capas**, lo que permite separar con claridad la interfaz web, las reglas del dominio forense, los flujos de procesamiento/verificación y la persistencia de metadatos y evidencias.

La elección de esta perspectiva arquitectónica responde al alcance académico del proyecto, el tamaño del equipo de desarrollo y la necesidad de mantener una base sencilla, auditable y coherente con los requisitos de integridad y cadena de custodia.

## Estilo Arquitectónico

Se emplea una **arquitectura monolítica modular en capas**, donde los componentes principales se integran dentro de una unidad de despliegue coherente, pero organizados por responsabilidad (gestión de casos, matriz de artefactos, ingesta/verificación, reportes y auditoría).

### Capas del Sistema

**Capa de Presentación (Cliente Web)**
- Implementada como aplicación web (SPA/SSR según la pila elegida).
- Gestiona vistas de casos, matriz de artefactos, líneas de tiempo, carga de paquetes de evidencia y exportación de reportes.
- Consume los servicios de la capa de aplicación/lógica de negocio mediante APIs internas.

**Capa de Lógica de Negocio y Dominio Forense**
- Implementa las reglas de clasificación de artefactos, validación de formatos, correlación de trazas y pasos de la metodología de recuperación.
- Coordina el cálculo y contraste de hashes criptográficos, control de versiones de hallazgos y trazabilidad de acciones del analista.
- Mantiene desacoplada la interfaz de usuario del almacenamiento y de las rutinas de adquisición/análisis.

**Capa de Integración y Procesamiento (Workers / Adaptadores)**
- Encapsula adaptadores para parsers de logs, bases de datos locales (p. ej., SQLite/JSON), inventarios de modelos y scripts de verificación.
- Permite aislar tareas pesadas o sensibles (lectura de lotes, *carving* de referencias, generación de manifiestos) sin bloquear la interfaz web.

**Capa de Persistencia y Evidencias**
- Almacena metadatos estructurados (casos, entradas de la matriz, usuarios/roles, bitácora de auditoría) en una base de datos relacional.
- Gestiona el repositorio de paquetes de evidencia, manifiestos de integridad y reportes generados, priorizando acceso de solo lectura sobre las fuentes originales.

## Consideraciones Forenses Transversales

- **Integridad y cadena de custodia:** registro de hashes, marcas de tiempo y bitácora inmutable (o de solo anexado) de consultas, importaciones y exportaciones.
- **Separación de entornos:** el navegador web no accede directamente al hardware ni a memoria volátil del equipo investigado; la adquisición se realiza mediante procedimientos/agentes externos documentados y se importa como paquetes verificables.

## Decisiones Arquitectónicas

Las decisiones clave se documentan mediante **Architecture Decision Records (ADR)** en la carpeta `/docs/ADR`. Cada ADR registra el contexto, la decisión adoptada, las alternativas descartadas y los impactos técnicos o forenses.