# 10 · Reclamos contra profesores

<span class="area area--d">D · Seguimiento académico</span> <span class="estado estado--pendiente">Pendiente de resolver</span>

Registro, derivación y seguimiento de los reclamos de estudiantes contra profesores, con resguardo de confidencialidad.

## Ficha del procedimiento

!!! hara "Qué hará la OGD"
    - Hace monitoreo y seguimiento de los reclamos hasta su cierre.

!!! operara "Cómo operará — sistemas y accesos"
    - Registro con resguardo de confidencialidad y derivación a quien corresponda.

!!! nohara "Qué no hará — quién resuelve"
    - No resuelve el fondo del reclamo ni evalúa docentes → **Jefatura / Encargado Docente**.

!!! pendiente "Pendiente de resolver"
    - Definir el proceso para levantar los reclamos de los estudiantes.

## Paso a paso

!!! warning "Borrador propuesto"
    Este paso a paso es una propuesta de trabajo; el canal y proceso de levantamiento de reclamos aún debe definirse.

1. **Ingreso.** El estudiante presenta su reclamo por el canal que se defina (formulario, correo u otro).
2. **Registro reservado.** La APA-OGD registra el reclamo con resguardo de confidencialidad, en un repositorio de acceso restringido.
3. **Derivación.** Deriva el caso a la Jefatura de Carrera o al Encargado Docente según la materia del reclamo, con los antecedentes registrados.
4. **Seguimiento.** Monitorea el estado del caso y los plazos de respuesta, solicitando actualización a quien lo tiene asignado.
5. **Cierre.** Cuando la Jefatura o el Encargado Docente resuelve y comunica, la OGD registra el cierre del caso. La OGD no participa de la resolución de fondo ni evalúa al docente.

## Diagrama de flujo

```mermaid
flowchart TD
    A["Estudiante presenta reclamo<br>(canal por definir)"] --> B["APA-OGD registra con<br>resguardo de confidencialidad"]
    B --> C["Deriva a Jefatura de Carrera /<br>Encargado Docente según la materia"]
    C --> D["Jefatura / Encargado Docente<br>gestiona y resuelve el fondo"]
    D --> E["OGD monitorea estado y plazos"]
    E --> F{"¿Caso resuelto<br>y comunicado?"}
    F -- "No" --> E
    F -- "Sí" --> G["OGD registra el cierre"]
```
