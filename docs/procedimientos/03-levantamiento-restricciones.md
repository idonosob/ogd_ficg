# 3 · Levantamiento de restricciones

<span class="area area--a">A · Gestión operativa</span> <span class="estado estado--pendiente">Pendiente de resolver</span>

Gestión de las solicitudes de los estudiantes para inscribir asignaturas cuando el sistema se los impide por una restricción. En Banner existen cuatro restricciones de inscripción:

| Restricción | Qué significa |
|---|---|
| **Choque de horario** | El estudiante intenta inscribir asignaturas cuyos horarios se topan entre sí. |
| **Dispersión de nivel** | Intenta inscribir una asignatura dos o más niveles (semestres) por sobre su nivel actual. |
| **Máximo de créditos** | La inscripción supera la carga máxima de créditos permitida para el periodo. |
| **Prerrequisito no cumplido** | No tiene aprobada la asignatura exigida como requisito previo. |

## Ficha del procedimiento

!!! hara "Qué hará la OGD"
    - Resolverá directamente **choque de horario** y **dispersión de nivel** (según la propuesta que se adopte).

!!! operara "Cómo operará — sistemas y accesos"
    - Existen **tres propuestas de operación** (ver más abajo). Ninguna está decidida aún.

!!! nohara "Qué no hará — quién resuelve"
    - No levanta prerrequisitos ni máximo de créditos → la **Jefatura de Carrera** los revisa directamente en los sistemas.
    - No prepara antecedentes ni autoriza excepciones académicas.

!!! pendiente "Pendiente de resolver"
    - **Decidir cuál de las tres propuestas se adopta** (Facultad + carreras).
    - Si se adopta la propuesta 1 o 2: crear el perfil APA-OGD en Banner — solicitar autorización a la VRA.

## Las tres propuestas en discusión

=== "Propuesta 1 — Perfil APA-OGD"

    La OGD resuelve directamente **choque de horario** y **dispersión de nivel** en todas las carreras piloto, mediante un nuevo perfil **APA-OGD en Banner** (con permisos solo para esas dos restricciones y las carreras asignadas). Las solicitudes del sistema actual llegarían a las APA-OGD y también a las Jefaturas. Prerrequisito y máximo de créditos siguen siendo revisados por la Jefatura directamente en los sistemas.

    ```mermaid
    flowchart TD
        A["Estudiante solicita levantamiento<br>en el sistema"] --> B{"¿Tipo de restricción?"}
        B -- "Choque de horario /<br>dispersión de nivel" --> C["APA-OGD verifica el caso<br>según criterios definidos"]
        C --> D{"¿Cumple criterios?"}
        D -- "Sí" --> E["Levanta la restricción en Banner<br>con el perfil APA-OGD"]
        D -- "No" --> F["Rechaza e informa al estudiante<br>(o deriva si hay duda)"]
        B -- "Prerrequisito /<br>máximo de créditos" --> G["La Jefatura de Carrera lo revisa<br>directamente en los sistemas"]
        E --> H["Registro en matriz y cierre"]
        F --> H
    ```

=== "Propuesta 2 — Solo ciclo básico"

    La OGD resuelve las solicitudes de **choque de horario y dispersión de nivel** únicamente de las asignaturas del **ciclo básico**. El resto de las solicitudes sigue el flujo actual con las Jefaturas. También requiere el perfil APA-OGD en Banner, con un alcance más acotado.

    ```mermaid
    flowchart TD
        A["Estudiante solicita levantamiento<br>en el sistema"] --> B{"¿Asignatura de ciclo básico<br>con choque o dispersión?"}
        B -- "Sí" --> C["APA-OGD verifica y resuelve<br>con el perfil APA-OGD"]
        B -- "No" --> D["La Jefatura de Carrera resuelve<br>como se hace actualmente"]
        C --> E["Registro en matriz y cierre"]
        D --> E
    ```

=== "Propuesta 3 — La OGD no resuelve"

    La OGD **no resuelve** solicitudes de levantamiento de restricción: se mantiene el flujo actual, en que cada Jefatura de Carrera resuelve todas las solicitudes en el sistema. No requiere perfil nuevo en Banner.

## Paso a paso

!!! warning "Borrador propuesto"
    El paso a paso definitivo depende de la propuesta que se adopte. El siguiente corresponde a la **propuesta 1** (la de mayor alcance para la OGD).

1. **Ingreso.** El estudiante ingresa su solicitud de levantamiento en el sistema (como lo hace hoy). La solicitud llega a las APA-OGD y también a la Jefatura.
2. **Clasificación.** La APA-OGD identifica el tipo de restricción.
3. **Prerrequisito o máximo de créditos:** no interviene; la Jefatura lo revisa directamente en el sistema.
4. **Choque de horario o dispersión de nivel:** la APA-OGD verifica el caso contra los criterios definidos por la carrera.
5. **Resolución.** Si cumple los criterios, levanta la restricción en Banner con el perfil APA-OGD e informa al estudiante. Si no cumple, rechaza e informa; ante cualquier duda, deriva a la Jefatura.
6. **Cierre.** Registra la gestión en la matriz de seguimiento (solicitud, criterio aplicado, resultado).
