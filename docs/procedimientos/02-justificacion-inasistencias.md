# 2 · Justificación de inasistencias

<span class="area area--a">A · Gestión operativa</span> <span class="estado estado--pendiente">Pendiente de resolver</span>

Recepción y gestión de las justificaciones de inasistencia a clases y evaluaciones, aplicando los lineamientos internos de la Facultad (Resolución 251/2025).

## Ficha del procedimiento

!!! hara "Qué hará la OGD"
    - Gestiona justificaciones de inasistencia a clases y evaluaciones.
    - Aplica los lineamientos internos de la Facultad (Resolución 251/2025).

!!! operara "Cómo operará — sistemas y accesos"
    - Recepción por el canal OGD, registro y envío de respaldos a docentes.

!!! nohara "Qué no hará — quién resuelve"
    - No decide recuperación de evaluaciones ni excepciones → **Jefatura de Carrera / Encargado Docente**.

!!! pendiente "Pendiente de resolver"
    - Revisar cómo operarán los lineamientos de la Res. 251/2025 con el nuevo **Portal Coloso** — resolver entre Facultad y carreras antes de operar.

## Paso a paso

!!! warning "Borrador propuesto"
    Este paso a paso es una propuesta de trabajo. El flujo definitivo depende de cómo se integren los lineamientos de la Res. 251/2025 con el Portal Coloso.

1. **Presentación.** El estudiante presenta su justificación con el respaldo correspondiente (certificado médico, fallecimiento, fuerza mayor u otro contemplado en la Res. 251/2025), dentro del plazo establecido, por el canal OGD o el Portal Coloso (por definir).
2. **Verificación.** Una APA-OGD verifica que la justificación esté dentro de plazo y que la documentación de respaldo esté completa.
3. **Registro y acuse.** Si está completa: registra el caso en la matriz de seguimiento, acusa recibo al estudiante y archiva el respaldo en la carpeta correspondiente.
4. **Comunicación a docentes.** Envía el aviso con los antecedentes a los docentes de las asignaturas afectadas, para los fines que correspondan según los lineamientos.
5. **Derivación.** Si la justificación está incompleta, fuera de plazo, o afecta evaluaciones, asistencia mínima u otra materia que exceda los lineamientos: deriva a la Jefatura de Carrera o al Encargado Docente según corresponda.
6. **Cierre.** Actualiza el estado en la matriz de seguimiento.

## Diagrama de flujo

```mermaid
flowchart TD
    A["Estudiante presenta justificación<br>con respaldo (Res. 251/2025)"] --> B["APA-OGD verifica<br>plazo y documentación"]
    B --> C{"¿Completa, en plazo y<br>dentro de los lineamientos?"}
    C -- "Sí" --> D["Registra, acusa recibo<br>y archiva el respaldo"]
    D --> E["Comunica a los docentes<br>de las asignaturas afectadas"]
    C -- "No, o afecta evaluaciones /<br>asistencia mínima" --> F["Deriva a Jefatura de Carrera<br>o Encargado Docente"]
    E --> G["Cierre en la matriz de seguimiento"]
    F --> G
```
