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
│   ├── 📁 Vision
│   ├── 📝 Documentation_Architecture.md
│   └── 📝 SRS.md
├── 📁 src
│   ├── 📁 backend
│   │   ├── 📄 index.js
│   │   ├── ⚙️ package-lock.json
│   │   └── ⚙️ package.json
│   └── 📁 frontend
│       ├── 📁 public
│       │   ├── 🖼️ favicon.svg
│       │   └── 🖼️ icons.svg
│       ├── 📁 src
│       │   ├── 📁 assets
│       │   │   ├── 🖼️ hero.png
│       │   │   ├── 🖼️ react.svg
│       │   │   └── 🖼️ vite.svg
│       │   ├── 🎨 App.css
│       │   ├── 📄 App.jsx
│       │   ├── 🎨 index.css
│       │   └── 📄 main.jsx
│       ├── ⚙️ .gitignore
│       ├── ⚙️ .oxlintrc.json
│       ├── 📝 README.md
│       ├── 🌐 index.html
│       ├── ⚙️ package-lock.json
│       ├── ⚙️ package.json
│       └── 📄 vite.config.js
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
