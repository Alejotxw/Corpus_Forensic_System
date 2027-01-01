# Catálogo de requerimientos — Corpus Forensic System

- **Proyecto:** Corpus Forensic System
- **Versión del catálogo:** v1
- **Rama:** `docs/requerimientos-funcionales`
- **Arquitectura de referencia:** monolito modular en capas; cliente React + Vite; API Express; persistencia y autenticación con Firebase (Auth, Firestore, Storage) mediante Firebase Admin SDK
- **Enfoque forense:** identificación, clasificación, recuperación y trazabilidad de artefactos de IA generativa local (Ollama, LM Studio y entornos relacionados), con cadena de custodia
- **Normas de referencia:** ISO/IEC 27037 (identificación, recolección, adquisición y preservación de evidencia digital); NIST SP 800-86 (integración de técnicas forenses en respuesta a incidentes)
- **Alcance de este entregable:** RF-01 a RF-20 (requerimientos funcionales). El catálogo RNF-01 a RNF-20 se documentará en el siguiente incremento de este mismo archivo.

---

## 1. Propósito

Este catálogo define **qué debe hacer** el sistema para que el desarrollo tenga un alcance claro, verificable y alineado con la cadena de custodia. Cada requerimiento funcional incluye:

- descripción verificable;
- propósito forense o criterio de enfoque;
- actor principal;
- prioridad;
- criterio de aceptación;
- trazabilidad con módulo, capa, hito y PR previsto.

El sistema **no adquiere evidencia en vivo** desde el equipo investigado. La adquisición se realiza fuera de la plataforma, mediante procedimientos documentados, y el sistema recibe **paquetes de evidencia** que se verifican, clasifican, correlacionan y reportan.

---

## 2. Actores

| Actor | Descripción |
| --- | --- |
| Administrador | Gestiona usuarios, roles y configuración del sistema. |
| Custodio | Recibe, registra y controla el movimiento de evidencias y paquetes. |
| Analista forense | Examina artefactos, aplica la metodología, correlaciona eventos y documenta hallazgos. |
| Auditor | Consulta bitácoras, cadena de custodia y reportes en modo de solo lectura. |
| Sistema | Ejecuta verificaciones automáticas (hashes, marcas de tiempo UTC, bitácora). |

---

## 3. Módulos, capas e hitos

### 3.1 Módulos de la arquitectura

| Código | Módulo | Responsabilidad |
| --- | --- | --- |
| MOD-AUTH | Autenticación y roles | Identidad, sesión y control de acceso (Firebase Auth + Express + Admin SDK). |
| MOD-CASOS | Gestión de casos | Alta, asignación, estado y cierre de casos forenses. |
| MOD-CUST | Cadena de custodia | Registro de recepción, transferencia, consulta y exportación de evidencias. |
| MOD-ING | Ingesta y verificación | Carga de paquetes, hashes y contraste de integridad. |
| MOD-MAT | Matriz de artefactos | Catálogo, clasificación y trazabilidad de artefactos de IA local. |
| MOD-MET | Metodología de recuperación | Pasos documentados de identificación, preservación, examen y análisis. |
| MOD-TL | Línea de tiempo | Normalización temporal UTC y correlación de eventos. |
| MOD-AUD | Auditoría | Bitácora de solo anexado de acciones sobre casos y evidencias. |
| MOD-REP | Reportes | Generación y exportación de informes forenses. |

### 3.2 Hitos de desarrollo

| Hito | Nombre | Alcance |
| --- | --- | --- |
| H1 | Identidad y acceso | Autenticación, roles y autorización en la API. |
| H2 | Casos y custodia | Casos forenses, asignación y cadena de custodia. |
| H3 | Ingesta e integridad | Paquetes de evidencia, hashes y verificación. |
| H4 | Matriz y metodología | Matriz de artefactos, parsers y metodología de recuperación. |
| H5 | Análisis temporal | Línea de tiempo, correlación y hallazgos. |
| H6 | Auditoría y reportes | Bitácora, reportes y exportación verificable. |

### 3.3 PRs previstos

| PR previsto | Contenido |
| --- | --- |
| PR-AUTH | Firebase Auth, middleware Express de tokens y RBAC. |
| PR-CASOS | CRUD de casos y asignación de analistas. |
| PR-CUST | Registro de cadena de custodia. |
| PR-ING | Carga a Firebase Storage, manifiestos y hashes. |
| PR-MAT | Matriz de artefactos y clasificación. |
| PR-MET | Metodología de recuperación y parsers de artefactos. |
| PR-TL | Línea de tiempo y correlación. |
| PR-AUD | Bitácora de auditoría. |
| PR-REP | Reportes y exportación. |

---

## 4. Catálogo funcional (RF-01 a RF-20)

### RF-01 — Autenticación de usuarios

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe autenticar a cada usuario mediante Firebase Authentication antes de permitir el acceso a casos, evidencias o reportes. La API Express debe validar el token de identidad con Firebase Admin SDK en cada solicitud protegida. |
| **Propósito forense** | Toda acción sobre evidencia debe atribuirse a una identidad verificable. Sin autenticación no hay cadena de custodia ni auditoría confiable. |
| **Actor** | Todos los usuarios autenticados; Sistema. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | Un usuario sin token válido recibe rechazo de la API. Un usuario autenticado accede solo a las funciones de su rol. Cada acceso queda asociado al identificador de usuario. |
| **Trazabilidad** | MOD-AUTH · Capa de lógica de negocio · H1 · PR-AUTH |

### RF-02 — Gestión de roles y permisos

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe aplicar control de acceso basado en roles (Administrador, Custodio, Analista forense y Auditor). Los permisos deben restringir creación, modificación, consulta, exportación y administración según el rol. |
| **Propósito forense** | La separación de funciones reduce alteración indebida de evidencia y permite que un auditor revise el caso sin capacidad de modificar hallazgos. |
| **Actor** | Administrador; Sistema. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | Un Auditor puede consultar y no puede modificar evidencias ni hallazgos. Un Analista no puede administrar usuarios. Un intento no autorizado queda denegado y registrado. |
| **Trazabilidad** | MOD-AUTH · Capa de lógica de negocio · H1 · PR-AUTH |

### RF-03 — Registro de casos forenses

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe permitir crear, consultar, actualizar y cerrar casos forenses. Cada caso debe tener un identificador único, nombre, descripción, estado, fecha de apertura en UTC y responsable. |
| **Propósito forense** | El caso es el contenedor de la investigación. El identificador único permite vincular evidencias, hashes, hallazgos y reportes a un mismo expediente. |
| **Actor** | Custodio; Analista forense; Administrador. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | Al crear un caso se genera un identificador único e irrepetible. El caso aparece en el listado con estado, responsable y fecha UTC. Un caso cerrado no admite nuevas ingestas. |
| **Trazabilidad** | MOD-CASOS · Capa de lógica de negocio · H2 · PR-CASOS |

### RF-04 — Asignación de analistas a un caso

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe permitir asignar uno o más analistas y un custodio a un caso, y restringir el acceso al expediente a los usuarios asignados y a los roles de supervisión o auditoría. |
| **Propósito forense** | La asignación documenta quién está autorizado a examinar la evidencia y evita consultas no justificadas sobre el caso. |
| **Actor** | Administrador; Custodio. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | Un analista no asignado no puede abrir el caso. El cambio de asignación queda registrado con usuario, fecha UTC y caso afectado. |
| **Trazabilidad** | MOD-CASOS · Capa de lógica de negocio · H2 · PR-CASOS |

### RF-05 — Registro de cadena de custodia

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe registrar, para cada evidencia o paquete, la cronología de recepción, consulta, transferencia, exportación y cualquier cambio inevitable. Cada asiento debe incluir identificador de evidencia, persona, fecha y hora UTC, acción, motivo y autoridad. |
| **Propósito forense** | ISO/IEC 27037 exige documentar quién accedió a la evidencia, cuándo y con qué propósito. Este registro sostiene la admisibilidad y la revisión independiente. |
| **Actor** | Custodio; Analista forense; Sistema. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | Toda recepción, consulta relevante, transferencia o exportación genera un asiento de custodia. El historial de una evidencia se puede consultar completo y en orden temporal. |
| **Trazabilidad** | MOD-CUST · Capa de lógica de negocio · H2 · PR-CUST |

### RF-06 — Ingesta de paquetes de evidencia

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe permitir cargar un paquete de evidencia asociado a un caso. El paquete puede incluir logs, archivos JSON, manifiestos, historiales, conversaciones y metadatos de modelos de IA local. La carga debe almacenarse en Firebase Storage y sus metadatos en Firestore. |
| **Propósito forense** | La plataforma trabaja sobre copias importadas y verificables. Así se preserva la fuente original y se documenta el ingreso de cada objeto al expediente. |
| **Actor** | Custodio; Analista forense. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | Un paquete cargado queda vinculado al caso, con nombre original, tamaño, usuario que lo ingresó y fecha UTC. Un caso cerrado rechaza nuevas cargas. |
| **Trazabilidad** | MOD-ING · Capa de persistencia y evidencias · H3 · PR-ING |

### RF-07 — Cálculo y registro de hashes criptográficos

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe calcular el hash SHA-256 de cada archivo o paquete al momento de la ingesta y almacenar el valor, el algoritmo, la fecha UTC y el identificador del objeto. El hash debe conservarse separado del archivo de evidencia. |
| **Propósito forense** | El hash es el sello de integridad. NIST SP 800-86 y ISO/IEC 27037 exigen calcularlo lo antes posible y conservarlo para contrastes posteriores. |
| **Actor** | Sistema. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | Tras la ingesta, cada objeto muestra su SHA-256, algoritmo y fecha UTC. Recalcular el hash del mismo archivo produce el mismo valor. |
| **Trazabilidad** | MOD-ING · Capa de integración y procesamiento · H3 · PR-ING |

### RF-08 — Verificación de integridad por contraste de hashes

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe permitir verificar la integridad de una evidencia contrastando el hash almacenado con un nuevo cálculo. El resultado (coincide / no coincide) debe registrarse con fecha UTC y usuario o proceso que ejecutó la verificación. |
| **Propósito forense** | El contraste detecta alteración accidental o deliberada durante almacenamiento, consulta o exportación, y deja constancia del resultado. |
| **Actor** | Analista forense; Custodio; Auditor; Sistema. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | Si el archivo no cambió, la verificación informa coincidencia. Si el archivo fue alterado, informa discrepancia y registra el evento en auditoría y custodia. |
| **Trazabilidad** | MOD-ING · Capa de integración y procesamiento · H3 · PR-ING |

### RF-09 — Gestión de la matriz de artefactos

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe mantener una matriz de artefactos de IA generativa local. Cada entrada debe incluir plataforma (Ollama, LM Studio u otra soportada), tipo de artefacto, ruta o ubicación esperada, formato, valor forense y caso o fuente asociada cuando aplique. |
| **Propósito forense** | La matriz orienta la búsqueda y evita omisiones. Permite saber qué evidencia se espera encontrar y qué demuestra cada artefacto. |
| **Actor** | Analista forense; Administrador. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | Se puede crear, consultar, filtrar y actualizar una entrada de la matriz. Cada entrada conserva plataforma, tipo, ubicación, formato y valor forense. |
| **Trazabilidad** | MOD-MAT · Capa de lógica de negocio · H4 · PR-MAT |

### RF-10 — Clasificación de artefactos recuperados

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe clasificar cada artefacto recuperado según plataforma, categoría (log de servidor, manifiesto de modelo, blob, historial CLI, conversación, archivo adjunto, historial de descarga, metadatos de archivo) y estado (presente, eliminado con rastro, no localizado). |
| **Propósito forense** | La clasificación distingue rastros de uso, de instalación y de contenido conversacional. Un historial de descarga puede demostrar un modelo aunque el archivo ya no esté en disco. |
| **Actor** | Analista forense; Sistema. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | Un artefacto ingerido puede clasificarse y filtrarse por plataforma, categoría y estado. La clasificación queda asociada al caso y al archivo de origen. |
| **Trazabilidad** | MOD-MAT · Capa de lógica de negocio · H4 · PR-MAT |

### RF-11 — Seguimiento de la metodología de recuperación

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe guiar y registrar la metodología de recuperación por caso, con las fases de identificación, preservación, examen, análisis y reporte. Cada fase debe indicar estado, responsable, fecha UTC y evidencias asociadas. |
| **Propósito forense** | La metodología hace el trabajo repetible y justificable. Un tercero puede reconstruir qué se hizo, en qué orden y sobre qué evidencia. |
| **Actor** | Analista forense; Custodio. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | Un caso muestra las cinco fases con estado. No se puede marcar una fase como completada sin registrar responsable y evidencias o justificación. El avance queda en la bitácora. |
| **Trazabilidad** | MOD-MET · Capa de lógica de negocio · H4 · PR-MET |

### RF-12 — Extracción de artefactos desde paquetes ingeridos

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe extraer y normalizar artefactos desde los paquetes ingeridos, incluyendo al menos: logs de Ollama, manifiestos y blobs referenciados, historial CLI, conversaciones JSON de LM Studio, historial de descargas y metadatos de archivos adjuntos. |
| **Propósito forense** | La extracción convierte archivos crudos en hallazgos consultables, conservando la referencia al archivo de origen, la ruta interna y el hash. |
| **Actor** | Analista forense; Sistema. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | Tras procesar un paquete de prueba, el sistema lista los artefactos extraídos con tipo, origen, hash del archivo fuente y referencia al caso. Un formato no soportado se informa sin descartar el paquete. |
| **Trazabilidad** | MOD-MET · Capa de integración y procesamiento · H4 · PR-MET |

### RF-13 — Inventario de modelos y manifiestos

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe registrar un inventario de modelos identificados en la evidencia: nombre o identificador, plataforma, digest o SHA-256 cuando exista, tamaño, ruta, fecha de descarga o presencia, y si el archivo del modelo está presente o solo queda el rastro. |
| **Propósito forense** | Los manifiestos de Ollama y el historial de descargas de LM Studio permiten demostrar qué modelos existieron, incluso después de un borrado. El inventario documenta esa presencia. |
| **Actor** | Analista forense; Sistema. |
| **Prioridad** | Media |
| **Criterio de aceptación** | El inventario de un caso lista cada modelo detectado con identificador, hash o digest si está disponible, y estado de presencia. Se puede filtrar por plataforma. |
| **Trazabilidad** | MOD-MAT · Capa de lógica de negocio · H4 · PR-MAT |

### RF-14 — Reconstrucción de línea de tiempo

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe construir una línea de tiempo por caso a partir de los eventos extraídos (arranque de servicio, descarga de modelo, consulta, conversación, carga de archivo, borrado). Todos los eventos deben normalizarse a UTC y conservar la marca temporal original y su zona o formato de origen. |
| **Propósito forense** | La línea de tiempo permite reconstruir la secuencia de uso de la IA local y contrastar relatos con rastros técnicos. |
| **Actor** | Analista forense; Sistema. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | Los eventos de un caso se muestran ordenados por tiempo UTC. Cada evento indica fuente, artefacto de origen y marca temporal original. Se puede filtrar por rango de fechas. |
| **Trazabilidad** | MOD-TL · Capa de lógica de negocio · H5 · PR-TL |

### RF-15 — Correlación de eventos entre fuentes

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe permitir correlacionar eventos de distintas fuentes del mismo caso, por ejemplo un registro de API de Ollama con un modelo del manifiesto, o una conversación de LM Studio con un archivo adjunto y su hash. |
| **Propósito forense** | Un solo artefacto rara vez basta. La correlación vincula uso, modelo, contenido y tiempo, y fortalece el hallazgo. |
| **Actor** | Analista forense. |
| **Prioridad** | Media |
| **Criterio de aceptación** | El analista puede vincular dos o más eventos o artefactos y consultar esa relación desde cualquiera de ellos. La correlación registra autor, fecha UTC y justificación. |
| **Trazabilidad** | MOD-TL · Capa de lógica de negocio · H5 · PR-TL |

### RF-16 — Búsqueda y filtrado de hallazgos

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe permitir buscar y filtrar artefactos, eventos y hallazgos de un caso por texto, plataforma, tipo de artefacto, rango temporal UTC, hash y estado de clasificación. |
| **Propósito forense** | La búsqueda permite localizar indicios concretos (un modelo, un prompt, un digest, una ruta) sin alterar la evidencia. |
| **Actor** | Analista forense; Auditor. |
| **Prioridad** | Media |
| **Criterio de aceptación** | Una búsqueda por hash, plataforma o rango de fechas devuelve solo los elementos del caso que cumplen el criterio. Una búsqueda sin resultados lo informa de forma explícita. |
| **Trazabilidad** | MOD-MAT · Capa de presentación y lógica de negocio · H5 · PR-MAT |

### RF-17 — Registro de hallazgos y anotaciones del analista

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe permitir registrar hallazgos y anotaciones vinculados a un caso y a uno o más artefactos o eventos. Cada hallazgo debe incluir título, descripción, evidencia de soporte, autor, fecha UTC y estado (borrador, confirmado, descartado). |
| **Propósito forense** | El hallazgo documenta la interpretación del analista sin modificar el artefacto original. El vínculo con la evidencia permite revisar la justificación. |
| **Actor** | Analista forense. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | Un hallazgo no se puede confirmar sin al menos un artefacto o evento de soporte. El descarte exige justificación. El historial de cambios del hallazgo queda disponible. |
| **Trazabilidad** | MOD-MET · Capa de lógica de negocio · H5 · PR-MET |

### RF-18 — Bitácora de auditoría

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe registrar en una bitácora de solo anexado las acciones relevantes: autenticación, denegaciones de acceso, alta y cierre de casos, ingesta, verificación de hashes, cambios de clasificación, correlaciones, hallazgos, consultas de auditoría y exportaciones. Cada asiento debe incluir usuario, acción, objeto, resultado y fecha UTC. |
| **Propósito forense** | La bitácora permite auditar el proceso completo. ISO/IEC 27037 exige auditabilidad: un tercero debe poder reconstruir qué se hizo sobre la evidencia. |
| **Actor** | Sistema; Auditor; Administrador. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | Cada acción listada genera un asiento. La bitácora se consulta por caso, usuario o rango UTC. Un usuario operativo no puede editar ni borrar asientos. |
| **Trazabilidad** | MOD-AUD · Capa de persistencia · H6 · PR-AUD |

### RF-19 — Generación de reportes forenses

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe generar un reporte por caso que incluya identificación del expediente, alcance, metodología aplicada, inventario de evidencias, hashes, extracto de cadena de custodia, línea de tiempo relevante, hallazgos confirmados y limitaciones. |
| **Propósito forense** | El reporte comunica resultados de forma verificable. Debe permitir que un revisor contraste cada afirmación con evidencia, hash y registro de custodia. |
| **Actor** | Analista forense; Custodio. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | El reporte de un caso con evidencias y hallazgos incluye identificador del caso, lista de evidencias con SHA-256, extracto de custodia y hallazgos confirmados. Un caso sin hallazgos confirmados puede generar reporte con esa condición explícita. |
| **Trazabilidad** | MOD-REP · Capa de lógica de negocio · H6 · PR-REP |

### RF-20 — Exportación de evidencias, manifiestos y reportes

| Campo | Contenido |
| --- | --- |
| **Descripción** | El sistema debe permitir exportar el reporte del caso, el manifiesto de hashes y el extracto de cadena de custodia. Toda exportación debe registrar usuario, fecha UTC, objetos exportados y hash del paquete exportado. |
| **Propósito forense** | La exportación es un punto crítico de la cadena de custodia. El destinatario debe poder verificar que lo recibido coincide con lo registrado en el sistema. |
| **Actor** | Analista forense; Custodio; Auditor. |
| **Prioridad** | Alta |
| **Criterio de aceptación** | Una exportación genera un paquete con reporte y manifiesto SHA-256. El evento queda en custodia y auditoría. Un Auditor puede exportar reportes y no puede alterar evidencias. |
| **Trazabilidad** | MOD-REP · Capa de persistencia y evidencias · H6 · PR-REP |

---

## 5. Matriz de cobertura funcional

| Área exigida | Requerimientos |
| --- | --- |
| Autenticación y roles | RF-01, RF-02 |
| Casos y asignación | RF-03, RF-04 |
| Cadena de custodia | RF-05 |
| Ingesta de evidencias | RF-06 |
| Hashes e integridad | RF-07, RF-08 |
| Matriz de artefactos | RF-09, RF-10, RF-13, RF-16 |
| Metodología de recuperación | RF-11, RF-12, RF-17 |
| Línea de tiempo | RF-14, RF-15 |
| Auditoría | RF-18 |
| Reportes y exportación | RF-19, RF-20 |

---

## 6. Matriz de trazabilidad

| Código | Módulo | Hito | PR previsto | Capa principal |
| --- | --- | --- | --- | --- |
| RF-01 | MOD-AUTH | H1 | PR-AUTH | Lógica de negocio |
| RF-02 | MOD-AUTH | H1 | PR-AUTH | Lógica de negocio |
| RF-03 | MOD-CASOS | H2 | PR-CASOS | Lógica de negocio |
| RF-04 | MOD-CASOS | H2 | PR-CASOS | Lógica de negocio |
| RF-05 | MOD-CUST | H2 | PR-CUST | Lógica de negocio |
| RF-06 | MOD-ING | H3 | PR-ING | Persistencia y evidencias |
| RF-07 | MOD-ING | H3 | PR-ING | Integración y procesamiento |
| RF-08 | MOD-ING | H3 | PR-ING | Integración y procesamiento |
| RF-09 | MOD-MAT | H4 | PR-MAT | Lógica de negocio |
| RF-10 | MOD-MAT | H4 | PR-MAT | Lógica de negocio |
| RF-11 | MOD-MET | H4 | PR-MET | Lógica de negocio |
| RF-12 | MOD-MET | H4 | PR-MET | Integración y procesamiento |
| RF-13 | MOD-MAT | H4 | PR-MAT | Lógica de negocio |
| RF-14 | MOD-TL | H5 | PR-TL | Lógica de negocio |
| RF-15 | MOD-TL | H5 | PR-TL | Lógica de negocio |
| RF-16 | MOD-MAT | H5 | PR-MAT | Presentación y lógica de negocio |
| RF-17 | MOD-MET | H5 | PR-MET | Lógica de negocio |
| RF-18 | MOD-AUD | H6 | PR-AUD | Persistencia |
| RF-19 | MOD-REP | H6 | PR-REP | Lógica de negocio |
| RF-20 | MOD-REP | H6 | PR-REP | Persistencia y evidencias |

---

## 7. Relación con Firebase y Express

| Capacidad | Componente |
| --- | --- |
| Identidad y sesión | Firebase Authentication; validación de tokens en Express con Firebase Admin SDK (RF-01, RF-02). |
| Metadatos de casos, matriz, hallazgos, custodia y auditoría | Cloud Firestore (RF-03 a RF-05, RF-09 a RF-18). |
| Paquetes de evidencia y exportaciones | Firebase Storage (RF-06, RF-20). |
| Cálculo y contraste de hashes | Servicio Express de integridad (RF-07, RF-08). |
| Reportes | Generación en backend Express a partir de Firestore y Storage (RF-19, RF-20). |

---

## 8. Control de calidad del catálogo funcional

- Códigos únicos de RF-01 a RF-20, sin vacíos.
- Cada requerimiento tiene descripción, propósito forense, actor, prioridad, criterio de aceptación y trazabilidad.
- Las áreas de autenticación/roles, matriz de artefactos, metodología de recuperación, hashes, línea de tiempo, auditoría y reportes quedan cubiertas.
- Los requerimientos no funcionales (RNF-01 a RNF-20) se incorporarán a este documento en el siguiente paso, cubriendo integridad, seguridad, cifrado, rendimiento, trazabilidad temporal UTC, mantenibilidad y alineación normativa.
