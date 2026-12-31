# Reporte de Auditoría — Corpus Forensic System (Versión 1)

- **Proyecto:** Corpus Forensic System
- **Versión del reporte:** v1
- **Contexto:** Computación Forense (análisis y recuperación de artefactos en IA generativa local)
- **Ubicación sugerida:** `audit/reporte_v1_corpus_forensic_system.md`

---

## 1. Resumen ejecutivo

Este reporte documenta el estado y la evolución inicial del sistema **Corpus Forensic System** en su versión 1. El proyecto partió de un primer prototipo funcional como base, pero tras detectar desalineaciones frente al alcance forense requerido y ante la imposibilidad de levantar entrevistas con especialistas locales en Loja se optó por una investigación documental y técnica profunda. A partir de ese levantamiento se consolidó el nombre del sistema, se construyó un segundo prototipo mejor estructurado y se inició la documentación formal (requerimientos funcionales y no funcionales, ADRs y diagramas).

---

## 2. Cronología y evolución del desarrollo

### 2.1 Prototipo inicial (v0 / base)
- Se construyó un primer prototipo que, como aproximación inicial, cumplía con una base aceptable de presentación.
- Sin embargo, al contrastarlo con las necesidades reales de la materia, presentaba **desalineación** en estructura, enfoque y cobertura de artefactos forenses.

### 2.2 Limitación en el levantamiento con actores (entrevistas)
- Originalmente se contempló validar supuestos mediante entrevistas dirigidas a ingenieros o peritos forenses.
- **Restricción identificada:** en el entorno local (Loja) no se cuenta con contactos accesibles de especialistas en informática forense con disponibilidad para este levantamiento, sumado a limitaciones de recursos y redes para contactar perfiles externos.
- **Decisión tomada:** sustituir las entrevistas formales por una **investigación profunda** (revisión técnica, normativa y de herramientas forenses aplicables a entornos locales de IA generativa).

### 2.3 Investigación profunda y segundo prototipo
- La investigación amplió el alcance técnico y permitió definir con mayor claridad qué componentes, rutas, formatos y evidencias deben considerarse.
- Se desarrolló un **segundo prototipo** con mejor estructura, diseño más coherente y mayor alineación con el problema planteado.
- Se formalizó el nombre del sistema como **Corpus Forensic System**.

### 2.4 Estado actual: documentación técnica
El equipo se encuentra redactando y consolidando la documentación integral del sistema, incluyendo:
- Requerimientos funcionales y no funcionales (derivados de la investigación).
- Registros de decisiones de arquitectura (ADR).
- Diagramas de arquitectura, flujo y procesos forenses.
- Matriz de artefactos y metodología de recuperación.