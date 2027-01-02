# Documentación de Arquitectura

## 1. Propósito y alcance

**Corpus Forensic System** es una aplicación web para organizar, clasificar y analizar paquetes de evidencia relacionados con plataformas de inteligencia artificial generativa local, como Ollama y LM Studio. El sistema documenta la metodología, la integridad de las copias, la cadena de custodia y los resultados de cada caso.

La plataforma trabaja con paquetes de evidencia importados y copias preservadas. **No realiza adquisición en vivo de discos, memoria ni equipos investigados desde el navegador.** La adquisición se lleva a cabo fuera del sistema y su resultado se importa para análisis.

Este documento describe tanto la arquitectura técnica existente como la arquitectura objetivo definida por las historias de usuario. Firebase y los repositorios centralizados son parte del diseño objetivo y todavía no deben considerarse una integración implementada.

## 2. Estado actual y arquitectura objetivo

| Componente | Estado actual | Objetivo |
| --- | --- | --- |
| Interfaz web | Aplicación React con Vite; vistas de autenticación, casos, matriz, escenarios, custodia, integridad, metodología y reportes. | Conservar las vistas y conectarlas con servicios de aplicación y datos persistentes. |
| Estado del frontend | `useForensiaStore` usa datos de ejemplo y `localStorage`; los flujos son de demostración local. | Sustituir gradualmente persistencia local por llamadas autenticadas a la API, manteniendo la experiencia existente. |
| API | Backend Node.js/Express con configuración mediante `dotenv`, CORS y `express.json()`. La ruta de negocio disponible actualmente es `/api/salud`. | Añadir rutas protegidas, validación de tokens, autorización por rol y servicios de dominio. |
| Autenticación | Los formularios existen, pero validan localmente; no usan Firebase Authentication. | Firebase Authentication para identidad y sesión; perfiles y roles con acceso controlado. |
| Persistencia | No hay una base de datos Firebase conectada en el código actual. | Cloud Firestore para metadatos y Firebase Storage para paquetes y archivos asociados. |
| Procesamiento forense | Se muestran artefactos y hashes de ejemplo; no se procesa una ingesta real. | Parsers aislados, cálculo SHA-256, extracción, normalización UTC y registro verificable. |
| Repositorios y modelos | No se han implementado los repositorios Firebase ni los modelos de dominio como capa persistente. | Modelos serializables y repositorios que separen las vistas, las reglas de dominio y el almacenamiento. |

La arquitectura objetivo usa **React + Vite como SPA**, una **API Node.js + Express** y servicios Firebase. La API y el cliente son componentes separados; el backend organiza sus responsabilidades como un monolito modular en capas, no como microservicios.

## 3. Tecnologías y componentes

### Cliente web

- React y TypeScript, compilados y servidos con Vite.
- Las vistas se encuentran bajo `src/frontend/src/views/`; el enrutamiento actual usa el hash de la URL.
- El estado de demostración y su persistencia local se gestionan desde `src/frontend/src/state/useForensiaStore.ts`.
- La interfaz actual ya presenta flujos para login/registro, casos, matriz, escenarios, custodia, integridad, metodología y reportes.
- Las vistas no deben acceder directamente a Firestore o Storage. En la arquitectura objetivo llaman a servicios o repositorios cliente que consumen la API.

### API y backend

- Node.js con Express, módulos CommonJS.
- El código actual se encuentra en `src/backend/index.js`; la ruta `/api/salud` permite comprobar que el servidor está activo.
- En el estado actual se configura CORS para el cliente local, se procesan solicitudes JSON y se carga configuración con `dotenv`.
- La arquitectura objetivo incorpora Firebase Admin SDK en el servidor. La API valida el ID token antes de procesar rutas protegidas y aplica autorización en cada operación.

### Firebase objetivo

- **Firebase Authentication:** identidad y sesión del usuario.
- **Cloud Firestore:** perfiles y roles, casos, asignaciones, metadatos de evidencia, artefactos, metodología, eventos, hallazgos, custodia, auditoría y registros de exportación.
- **Firebase Storage:** paquetes importados y archivos de evidencia preservados.
- **Firebase Admin SDK:** acceso de servidor a Firestore y Storage, después de autenticar y autorizar la solicitud.

Estos servicios son decisiones de arquitectura objetivo; deben configurarse y probarse antes de tratar los flujos como persistentes o seguros en producción. Las credenciales de Admin SDK nunca se guardan en el cliente ni en el repositorio.

## 4. Capas de la arquitectura objetivo

### 4.1 Presentación

Responsable de mostrar vistas, formularios, filtros, carga, errores y resultados. Se conservará la estructura actual y se conectará a servicios de aplicación. La presentación no contiene consultas Firebase directas ni toma decisiones de autorización confiando únicamente en controles visuales.

### 4.2 Aplicación y dominio forense

Coordina casos de uso: autenticación, gestión de casos y asignaciones, ingesta, clasificación, metodología, verificación de integridad, correlación, hallazgos, custodia, auditoría, reportes y exportación. Aquí se validan reglas como impedir ingestas en casos cerrados o confirmar hallazgos sin soporte.

### 4.3 Modelos y repositorios

Los modelos representan los objetos del dominio y ofrecen `fromMap()` y `toMap()` cuando se serializan a/desde Firestore. Los repositorios encapsulan lectura y escritura; por ejemplo, `CaseRepository`, `EvidenceRepository`, `IntegrityRepository`, `CustodyRepository` y `AuditRepository`.

Los contratos deben permitir sustituir Firebase por mocks/fakes en pruebas unitarias. La UI solicita operaciones al repositorio o servicio, nunca a una instancia directa de Firestore o Storage.

### 4.4 API e integración

Express expone rutas versionables y valida el token Firebase Auth antes de ejecutar servicios protegidos. Los servicios aplican reglas de negocio y autorización; los adaptadores Firebase realizan persistencia mediante Admin SDK. Parsers y procesamiento de paquetes permanecen desacoplados de las vistas.

### 4.5 Persistencia y almacenamiento de evidencia

Firestore conserva metadatos y relaciones entre recursos por caso. Storage conserva los bytes de los paquetes importados. La evidencia original se trata como preservada: clasificación, extracción y anotaciones crean metadatos o derivados, pero no modifican el original.

## 5. Flujos de datos principales

### Autenticación y acceso

1. El usuario envía sus credenciales desde las vistas de login/registro.
2. Firebase Authentication establece la identidad y el cliente obtiene un ID token.
3. La API valida el token con Firebase Admin SDK y consulta rol/asignación requeridos.
4. El acceso se concede solo a las operaciones permitidas; los rechazos relevantes se auditan.

### Casos y persistencia

1. La vista existente prepara una solicitud de caso.
2. El modelo normaliza los datos y el repositorio invoca la API.
3. Express valida identidad, permisos, estado y reglas del caso.
4. El servicio persiste por medio del adaptador Firebase y devuelve datos normalizados.

### Ingesta e integridad

1. Un custodio o analista autorizado selecciona un paquete para un caso abierto.
2. La API valida el caso y registra estado/progreso de la operación.
3. El archivo se guarda en Storage y se calcula su SHA-256 en el proceso de ingesta.
4. Firestore recibe metadatos y el hash de referencia, que no se reemplaza en verificaciones futuras.
5. Los parsers extraen y normalizan resultados sin modificar la copia original; formatos no soportados se informan explícitamente.

### Custodia, análisis y reportes

Las operaciones relevantes generan registros asociados a usuario, caso y hora UTC. Los eventos de custodia y auditoría son de solo anexado. La línea de tiempo conserva marca temporal original y equivalente normalizado. Los reportes se construyen desde datos autorizados y las exportaciones incluyen manifiesto y hash verificable.

## 6. Seguridad y principios forenses

- **Denegación por defecto:** todas las rutas de negocio de la API requieren autenticación; solo salud puede ser pública.
- **Autorización en servidor:** los permisos se verifican en Express y no dependen de la visibilidad de botones o rutas del frontend.
- **Reglas Firebase:** Firestore y Storage parten de denegación por defecto. El cliente no escribe directamente evidencia, hashes, custodia ni auditoría; las operaciones sensibles pasan por la API.
- **Aislamiento por caso:** cada solicitud limita lecturas y escrituras a casos permitidos para el usuario.
- **Mínimo privilegio y secretos:** credenciales fuera del repositorio y separadas por entorno; no se escriben tokens ni claves en logs o reportes.
- **Integridad:** SHA-256 de referencia calculado al ingresar; las verificaciones se registran como eventos, sin reemplazar el original.
- **Solo anexado:** registros de custodia y bitácora no se editan ni eliminan por usuarios operativos.
- **Tiempos:** marcas creadas por el sistema en UTC/ISO 8601. Se conserva además la marca original y su formato/zona cuando proviene de un artefacto.
- **Transporte y almacenamiento:** HTTPS/TLS en despliegue y cifrado en reposo provisto por Firebase.
- **Alcance:** el navegador no adquiere datos del equipo investigado; procesa paquetes importados y copias autorizadas.

## 7. Organización de requerimientos e historias

Las 25 historias de usuario se encuentran en [`Requeriments/`](./Requeriments/). Se desarrollan sobre las pantallas existentes cuando estas ya cubren la interacción visual; las HU especifican principalmente la persistencia, autorización, procesamiento y trazabilidad que faltan para completar los flujos.

La matriz de trazabilidad de historias es:

| Área | Historias relacionadas |
| --- | --- |
| Autenticación, perfiles y roles | HU-001, HU-002 |
| Modelos, repositorios, casos y asignaciones | HU-003, HU-004, HU-005 |
| Custodia, línea de tiempo y auditoría | HU-006, HU-015, HU-019 |
| Ingesta, hash, metodología y extracción | HU-007, HU-008, HU-009, HU-012, HU-013 |
| Matriz, clasificación, inventario y correlación | HU-010, HU-011, HU-014, HU-016 |
| Búsqueda, hallazgos, reportes y exportación | HU-017, HU-018, HU-020, HU-021 |
| API, reglas, calidad y seguridad transversal | HU-022, HU-023, HU-024, HU-025 |

## 8. Diagramas de arquitectura y flujos

Los seis diagramas agrupados muestran procesos y responsabilidades. Cada nodo indica el identificador de HU relacionado. Los archivos actuales contienen las representaciones visuales de los diagramas:

1. [Usuarios, roles y acceso — HU-001, HU-002, HU-005](./Diagrams/Diagram-001%20Usuarios%20roles%20y%20acceso.md)
2. [Backend, casos y seguridad — HU-003, HU-004, HU-022, HU-023, HU-025](./Diagrams/Diagram-002%20Backend%20casos%20y%20seguridad.md)
3. [Ingesta, metodología e integridad — HU-007 a HU-009, HU-012, HU-013](./Diagrams/Diagram-003%20Ingesta%20metodologia%20e%20integridad.md)
4. [Catálogo, matriz y análisis — HU-010, HU-011, HU-014, HU-016, HU-017](./Diagrams/Diagram-004%20Catalogo%20matriz%20y%20analisis.md)
5. [Custodia, auditoría y reportes — HU-006, HU-015, HU-018 a HU-021](./Diagrams/Diagram-005%20Custodia%20auditoria%20y%20reportes.md)
6. [Interacción web y QA — HU-017, HU-024](./Diagrams/Diagram-006%20Interaccion%20web%20y%20QA.md)

HU-017 aparece en los diagramas de catálogo y de QA: el primero representa la búsqueda como capacidad de análisis; el segundo, su interacción en la interfaz y validación de calidad.

## 9. Pruebas y evolución

- **Unitarias:** probar reglas del dominio y modelos con repositorios simulados, sin levantar servicios Firebase reales.
- **Integración:** probar API, middleware, repositorios y reglas con Firebase Emulator Suite cuando la integración se implemente.
- **Interfaz:** validar estados de carga, error, resultados vacíos y permisos; reutilizar las vistas actuales.
- **Rendimiento:** medir consultas operativas con hasta 1 000 eventos o artefactos y comprobar el umbral definido en los requisitos.
- **Evolución:** añadir parsers y repositorios en sus capas correspondientes, evitando que un cambio en Firebase obligue a reescribir las vistas.

## 10. Decisiones arquitectónicas

Las decisiones formales se documentan como ADR dentro de [`ADR/`](./ADR/). Cada registro debe incluir contexto, decisión, alternativas e impactos técnicos y forenses. El primer registro es [`ADR-001: Arquitectura modular y persistencia con Firebase`](./ADR/ADR-001-arquitectura-modular-y-firebase.md). Esta arquitectura se alinea con los requisitos funcionales y no funcionales de [`Requerimientos_corpus_forensic_system.md`](./Requerimientos_corpus_forensic_system.md) y con las historias detalladas en [`Requeriments/`](./Requeriments/).
