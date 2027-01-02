# Mi Proyecto (React + Vite + Express)

Sistema full-stack dividida en dos carpetas independientes: un **frontend** construido con **React + Vite** y un **backend** con **Node.js + Express** (usando CommonJS). El proyecto está pensado para mantener desacoplada la interfaz de usuario de la API, facilitar el desarrollo local con proxy y permitir despliegues separados.

## Estructura del proyecto


```
├── 📁 .GitHub
│   ├── 📄 CODEOWNERS
│   └── 📝 Pull_Request.md
├── 📁 Docs
│   ├── 📁 ADR
│   ├── 📁 Audit
│   │   └── 📝 reporte_de_auditor_a_corpus_forensic_system_v1.md
│   ├── 📁 Diagrams
│   ├── 📁 Investigation
│   ├── 📁 Requeriments
│   │   ├── 📝 HU-001 Autenticación con Firebase.md
│   │   ├── 📝 HU-002 Gestión de roles y permisos.md
│   │   ├── 📝 HU-003 Modelos y repositorios centralizados.md
│   │   ├── 📝 HU-004 Gestión persistente de casos.md
│   │   ├── 📝 HU-005 Asignación de analistas y custodios.md
│   │   ├── 📝 HU-006 Persistencia de cadena de custodia.md
│   │   ├── 📝 HU-007 Ingesta de paquetes de evidencia.md
│   │   ├── 📝 HU-008 Cálculo de hash SHA-256.md
│   │   ├── 📝 HU-009 Verificación de integridad desde Firebase.md
│   │   ├── 📝 HU-010 Matriz persistente de artefactos.md
│   │   ├── 📝 HU-011 Clasificación de artefactos recuperados.md
│   │   ├── 📝 HU-012 Metodología persistente por caso.md
│   │   ├── 📝 HU-013 Extracción de artefactos desde paquetes.md
│   │   ├── 📝 HU-014 Inventario de modelos y manifiestos.md
│   │   ├── 📝 HU-015 Línea de tiempo persistente en UTC.md
│   │   ├── 📝 HU-016 Correlación de eventos y artefactos.md
│   │   ├── 📝 HU-017 Búsqueda y filtrado de hallazgos.md
│   │   ├── 📝 HU-018 Registro de hallazgos y anotaciones.md
│   │   ├── 📝 HU-019 Bitácora de auditoría de solo anexado.md
│   │   ├── 📝 HU-020 Generación persistente de reportes.md
│   │   ├── 📝 HU-021 Exportación verificable de reportes.md
│   │   ├── 📝 HU-022 API Express protegida por Firebase Auth.md
│   │   ├── 📝 HU-023 Reglas Firebase con denegación inicial.md
│   │   ├── 📝 HU-024 Disponibilidad, fallos y rendimiento controlado.md
│   │   └── 📝 HU-025 Seguridad, configuración y trazabilidad normativa.md
│   ├── 📁 Vision
│   ├── 📝 Documentation_Architecture.md
│   ├── 📝 Requerimientos_corpus_forensic_system.md
│   └── 📝 SRS.md
├── 📁 src
│   ├── 📁 backend
│   │   ├── 📄 index.js
│   │   ├── ⚙️ package-lock.json
│   │   └── ⚙️ package.json
│   └── 📁 frontend
│       ├── 📁 .figma
│       │   ├── 📁 make
│       │   │   ├── 📄 analyze-routes
│       │   │   ├── 📄 deploy
│       │   │   ├── 📄 deploy-preview
│       │   │   ├── ⚙️ deploy.json
│       │   │   ├── 📄 dev
│       │   │   ├── ⚙️ dev.json
│       │   │   ├── 📄 format
│       │   │   ├── 📄 install
│       │   │   ├── 📄 langserver
│       │   │   └── ⚙️ site.json
│       │   └── 📝 README.md
│       ├── 📁 public
│       │   ├── 📁 assets
│       │   │   ├── 🖼️ 2364dbda2c5c4f9d.svg
│       │   │   ├── 🖼️ 34a30cc34a30f901.svg
│       │   │   ├── 🖼️ 43e75e164108b794.svg
│       │   │   ├── 🖼️ 451e9f3374199afa.svg
│       │   │   ├── 🖼️ 79a83d8021544b86.svg
│       │   │   ├── 🖼️ 7ccb1591b6b206a9.svg
│       │   │   ├── 🖼️ 7d8117d62033831a.svg
│       │   │   ├── 🖼️ 8e071711122c1d7a.svg
│       │   │   ├── 🖼️ 94772baee538007c.svg
│       │   │   ├── 🖼️ 95c4a9934b5143de.svg
│       │   │   ├── 🖼️ 9629116c81c56ab2.svg
│       │   │   ├── 🖼️ 96552da5fb65ee9c.svg
│       │   │   ├── 🖼️ a6a21a64a0575096.svg
│       │   │   ├── 🖼️ b72257a92cf3999b.svg
│       │   │   ├── 🖼️ b9ea627215fe1307.svg
│       │   │   ├── 🖼️ c254eccd2ad348b1.svg
│       │   │   ├── 🖼️ dfedac8098def261.svg
│       │   │   └── 🖼️ f5d7adfac82a5e2c.svg
│       │   ├── ⚙️ .gitattributes
│       │   └── 🖼️ favicon.png
│       ├── 📁 src
│       │   ├── 📁 components
│       │   │   ├── 📄 WorkspaceLayout.tsx
│       │   │   └── 📄 ui.tsx
│       │   ├── 📁 data
│       │   │   └── 📄 seedData.ts
│       │   ├── 📁 state
│       │   │   └── 📄 useForensiaStore.ts
│       │   ├── 📁 types
│       │   │   └── 📄 forensia.ts
│       │   ├── 📁 views
│       │   │   ├── 📄 AuthView.tsx
│       │   │   ├── 📄 CasesView.tsx
│       │   │   ├── 📄 CustodyView.tsx
│       │   │   ├── 📄 DashboardView.tsx
│       │   │   ├── 📄 IntegrityView.tsx
│       │   │   ├── 📄 LandingView.tsx
│       │   │   ├── 📄 MatrixView.tsx
│       │   │   ├── 📄 MethodologyView.tsx
│       │   │   ├── 📄 ReportsView.tsx
│       │   │   └── 📄 ScenariosView.tsx
│       │   ├── 📄 App.tsx
│       │   ├── 🎨 index.css
│       │   ├── 📄 main.tsx
│       │   └── 📄 vite-env.d.ts
│       ├── ⚙️ .gitattributes
│       ├── ⚙️ .gitignore
│       ├── ⚙️ .mise.toml
│       ├── ⚙️ .oxlintrc.json
│       ├── 📝 AGENTS.md
│       ├── 📝 CLAUDE.md
│       ├── 📝 README.md
│       ├── 🌐 index.html
│       ├── ⚙️ package-lock.json
│       ├── ⚙️ package.json
│       ├── ⚙️ pnpm-lock.yaml
│       ├── ⚙️ tsconfig.json
│       └── 📄 vite.config.ts
├── 📄 LICENSE
└── 📝 README.md
```

## Requisitos previos

- **Node.js** (LTS recomendado) y **npm**:

```bash
node -v
npm -v
```

## Cómo correr el proyecto

Necesitarás **dos terminales** abiertas (una para el backend y otra para el frontend).

### 1. Correr el backend

```bash
cd backend
npm install
```

Crea el archivo `backend/.env`:

```env
PORT=4000
```

Inicia el servidor en desarrollo (con recarga automática usando `nodemon`):

```bash
npm run dev
```

*(Para ejecución sin recarga automática: `npm start`.)*

### 2. Correr el frontend

En otra terminal, desde la raíz del proyecto:

```bash
cd frontend
npm install
npm run dev
```

Abre la URL que muestra Vite (por lo general `http://localhost:5173`).
