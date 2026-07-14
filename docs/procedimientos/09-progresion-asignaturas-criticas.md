# 9 · Progresión y asignaturas críticas

<span class="area area--d">D · Seguimiento académico</span> <span class="estado estado--operativo">Operativo</span>

Monitoreo de la progresión de los estudiantes y del comportamiento de las asignaturas críticas de cada carrera.

## Ficha del procedimiento

!!! hara "Qué hará la OGD"
    - Monitorea la progresión: estudiantes en alerta, deserción, suspensión de semestre, entre otros.
    - Monitorea asignaturas críticas y el seguimiento de planes de mejora.

!!! operara "Cómo operará — sistemas y accesos"
    - Datos de avance curricular vía Banner / Argos y BI; nóminas y reportes a las carreras.

!!! nohara "Qué no hará — quién resuelve"
    - No resuelve cambios de carrera, traslados, convalidaciones, retiros temporales ni anulaciones de semestre → **Jefatura o Encargado Docente según corresponda**.

!!! pendiente "Pendiente de resolver"
    - Sin pendientes — puede operar desde el inicio.

## Paso a paso

!!! note "Puede operar desde el inicio"
    El siguiente paso a paso es una propuesta inicial que se ajustará con la práctica.

1. **Extracción periódica.** En cada hito del semestre (cierres de notas parciales, fin de periodo), la OGD extrae los datos de avance curricular desde Banner / Argos y BI.
2. **Nóminas de progresión.** Genera las nóminas de monitoreo: estudiantes en alerta académica, en riesgo de deserción, con suspensión de semestre, entre otros.
3. **Asignaturas críticas.** Identifica asignaturas con alta reprobación u otros indicadores críticos, y revisa el estado de los planes de mejora comprometidos.
4. **Reporte.** Prepara el reporte por carrera y lo entrega a la Jefatura.
5. **Decisión de la carrera.** La Jefatura define las intervenciones (citaciones, derivaciones, acciones con docentes); la OGD registra los acuerdos para su seguimiento.
6. **Seguimiento.** En el siguiente ciclo, la OGD reporta la evolución de los casos y compromisos.

Las solicitudes individuales de los estudiantes (cambio de carrera, traslado, convalidación, retiro temporal, anulación de semestre) **no pasan por la OGD**: las resuelve la Jefatura o el Encargado Docente según corresponda.

## Diagrama de flujo

```mermaid
flowchart TD
    A["Hito del semestre<br>(cierre de notas, fin de periodo)"] --> B["OGD extrae datos de avance<br>(Banner/Argos, BI)"]
    B --> C["Genera nóminas: alerta, deserción,<br>suspensión, entre otros"]
    B --> D["Identifica asignaturas críticas<br>y revisa planes de mejora"]
    C --> E["Reporte por carrera<br>entregado a la Jefatura"]
    D --> E
    E --> F["La Jefatura define intervenciones"]
    F --> G["OGD registra acuerdos<br>y hace seguimiento en el siguiente ciclo"]
```
