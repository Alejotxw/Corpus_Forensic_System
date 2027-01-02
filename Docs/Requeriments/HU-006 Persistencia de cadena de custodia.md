# Historia de Usuario – Arquitectura de Repositorios y Modelado
**(Frontend completo: la ficha y la línea de tiempo funcionan con estado local; falta Firestore y reglas de solo anexado)**

**Como** custodio forense
**Quiero** registrar y consultar la cadena de custodia de cada evidencia
**Para** documentar recepción, transferencia y consulta con trazabilidad verificable.

## Criterios de Aceptación

### Escenario: Modelado de custodia
**Dado** que la ficha existente contiene identificación, etiquetado, embalaje y transferencia
**Cuando** se guardan sus datos
**Entonces** `CustodyRecordModel` y `CustodyEventModel` implementan `fromMap()` y `toMap()`.

### Escenario: Repositorio de custodia
**Dado** que el usuario registra una evidencia o evento
**Cuando** llama a `CustodyRepository`
**Entonces** el repositorio persiste los datos y devuelve errores controlados sin acceso directo de la UI a Firestore.

### Escenario: Historial cronológico
**Dado** que existen varios eventos
**Cuando** se consulta la custodia
**Entonces** se muestra la línea de tiempo asociada al caso y ordenada por fecha UTC.

### Escenario: Solo anexado
**Dado** que un asiento ya fue creado
**Cuando** intenta editarse o borrarse
**Entonces** se rechaza la operación mediante API y reglas Firebase.
