# 1 · Atención estudiantil general

<span class="area area--a">A · Gestión operativa</span> <span class="estado estado--pendiente">Pendiente de resolver</span>

La puerta de entrada de los estudiantes a la OGD: consultas generales, orientación sobre trámites curriculares y recepción de solicitudes, por correo, formulario o de manera presencial.

## Ficha del procedimiento

!!! hara "Qué hará la OGD"
    - Los estudiantes de las carreras piloto deberán comunicarse con la OGD.
    - Responde el correo **docencia.ficg@ucn.cl** y atiende presencialmente.
    - Orienta sobre trámites curriculares y procesa consultas (formularios u otras alternativas).

!!! operara "Cómo operará — sistemas y accesos"
    - Correo gestionado por un grupo de APA-OGD bajo supervisión de la Facultad.
    - Las Jefaturas de Carrera podrán derivar correos a la oficina.
    - Acceso a sistemas para las APA-OGD: Banner, workflow, Argos y páginas administrativas.

!!! nohara "Qué no hará — quién resuelve"
    - Sin acceso al correo de las Jefaturas de Carrera (son correos personales del académico que ejerce el cargo).
    - Decisiones académicas y excepciones → **Jefatura de Carrera**.

!!! pendiente "Pendiente de resolver"
    - Crear las láminas e infografías para estudiantes.
    - Crear el perfil APA-OGD en Banner — solicitar autorización a la VRA.

## Paso a paso

!!! warning "Borrador propuesto"
    Este paso a paso es una propuesta de trabajo; debe validarse con la Facultad y las carreras antes de comenzar a operar.

1. **Ingreso.** El estudiante escribe a `docencia.ficg@ucn.cl`, completa el formulario o acude presencialmente a la oficina. Las Jefaturas de Carrera también pueden derivar correos que reciban directamente.
2. **Registro.** Una APA-OGD toma el caso desde la bandeja compartida y lo registra en la matriz de seguimiento: fecha, carrera, tipo de consulta y canal de ingreso.
3. **Clasificación.** Determina si la consulta es operativa (información, orientación, trámite estándar) o si implica una decisión académica, una excepción o un caso sensible.
4. **Resolución directa.** Si es operativa, responde con información oficial —usando una plantilla cuando exista— y registra la respuesta entregada.
5. **Derivación.** Si implica decisión académica, deriva a la Jefatura de Carrera con el antecedente ya registrado e informa al estudiante que su caso fue derivado.
6. **Cierre.** Actualiza el estado en la matriz de seguimiento. El registro alimenta los indicadores de gestión de la OGD.

## Diagrama de flujo

```mermaid
flowchart TD
    A["Estudiante contacta a la OGD<br>(correo, formulario o presencial)"] --> B["APA-OGD registra el caso<br>en la matriz de seguimiento"]
    J["Jefatura de Carrera<br>deriva un correo"] --> B
    B --> C{"¿Consulta operativa?"}
    C -- "Sí" --> D["Responde con información oficial<br>(plantilla si existe)"]
    C -- "No: decisión académica<br>o caso sensible" --> E["Deriva a la Jefatura de Carrera<br>con antecedentes e informa al estudiante"]
    D --> F["Cierre: estado actualizado en la matriz"]
    E --> F
```
