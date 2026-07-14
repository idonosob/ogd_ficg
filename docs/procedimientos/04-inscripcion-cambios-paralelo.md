# 4 · Inscripción y cambios de paralelo

<span class="area area--a">A · Gestión operativa</span> <span class="estado estado--pendiente">Pendiente de resolver</span>

Ejecución de inscripciones de asignaturas, eliminaciones y cambios de paralelo solicitados por los estudiantes, bajo criterios definidos por cada carrera.

## Ficha del procedimiento

!!! hara "Qué hará la OGD"
    - Ejecuta inscripciones de asignaturas y cambios de paralelo solicitados por los estudiantes.

!!! operara "Cómo operará — sistemas y accesos"
    - Mismo perfil APA-OGD en Banner.
    - Registro de cada solicitud en la matriz de seguimiento.

!!! nohara "Qué no hará — quién resuelve"
    - No define los criterios de procedencia → **los fijan las carreras**.

!!! pendiente "Pendiente de resolver"
    - Determinar con las carreras las condiciones y criterios para aceptar y ejecutar un cambio de paralelo, y la inscripción y eliminación de asignaturas.

## Paso a paso

!!! warning "Borrador propuesto"
    Este paso a paso es una propuesta de trabajo; los criterios de aceptación deben definirse con cada carrera antes de operar.

1. **Ingreso.** El estudiante presenta su solicitud por el canal OGD (formulario o correo), indicando asignatura, NRC/paralelo y motivo.
2. **Registro.** La APA-OGD registra la solicitud en la matriz de seguimiento.
3. **Verificación.** Revisa la solicitud contra los criterios definidos por la carrera: cupo disponible, conflicto declarado, situación del estudiante y periodo vigente.
4. **Ejecución.** Si cumple los criterios: ejecuta la inscripción, eliminación o cambio de paralelo en Banner con el perfil APA-OGD e informa al estudiante.
5. **Derivación.** Si no cumple los criterios o requiere una excepción (sobrecupo, priorización de cupos críticos, levantamiento adicional): deriva a la Jefatura de Carrera o al Encargado Docente según corresponda.
6. **Cierre.** Actualiza el estado en la matriz de seguimiento.

## Diagrama de flujo

```mermaid
flowchart TD
    A["Estudiante solicita inscripción,<br>eliminación o cambio de paralelo"] --> B["APA-OGD registra la solicitud<br>en la matriz de seguimiento"]
    B --> C{"¿Cumple los criterios<br>definidos por la carrera?"}
    C -- "Sí" --> D["Ejecuta en Banner<br>con el perfil APA-OGD"]
    C -- "No, o requiere excepción<br>(sobrecupo, priorización)" --> E["Deriva a Jefatura de Carrera /<br>Encargado Docente"]
    D --> F["Informa al estudiante"]
    E --> F
    F --> G["Cierre en la matriz de seguimiento"]
```
