# 6 · Campus Virtual y anuncios masivos

<span class="area area--b">B · Comunicaciones y vinculación</span> <span class="estado estado--pendiente">Pendiente de resolver</span>

Envío de anuncios masivos a los estudiantes de cada carrera a través del curso "Jefatura de Carrera" en Campus Virtual.

## Ficha del procedimiento

!!! hara "Qué hará la OGD"
    - Envía anuncios masivos a estudiantes desde el curso "Jefatura de Carrera" en Campus Virtual.

!!! operara "Cómo operará — sistemas y accesos"
    - Nuevo rol APA-OGD a definir con UCN Virtual, con acceso a ese curso.
    - La Jefatura mantiene su acceso actual: ambos podrán enviar mensajes masivos.

!!! nohara "Qué no hará — quién resuelve"
    - Sin acceso al correo de las Jefaturas de Carrera.
    - No interviene los cursos de asignaturas.

!!! pendiente "Pendiente de resolver"
    - Crear el rol APA-OGD en Campus Virtual — conversar con UCN Virtual.

## Paso a paso

!!! warning "Borrador propuesto"
    Este paso a paso es una propuesta de trabajo; requiere que UCN Virtual habilite el rol APA-OGD.

1. **Origen.** La necesidad de un anuncio masivo nace de la Jefatura de Carrera, de la Facultad o de la propia operación de la OGD (plazos, convocatorias, recordatorios).
2. **Solicitud.** Si lo pide la carrera, la solicitud ingresa por el canal OGD y se registra en la matriz de seguimiento.
3. **Contenido.** La APA-OGD redacta o recibe el contenido del anuncio. Si el mensaje contiene información propia de la carrera, lo valida con la Jefatura antes de publicar.
4. **Publicación.** Publica el anuncio en el curso "Jefatura de Carrera" del Campus Virtual con el rol APA-OGD. La Jefatura conserva su acceso y puede publicar directamente cuando lo prefiera.
5. **Registro.** Registra el envío (fecha, carrera, tema) como respaldo y para los indicadores.

## Diagrama de flujo

```mermaid
flowchart TD
    A["Necesidad de anuncio masivo<br>(Jefatura, Facultad u OGD)"] --> B["Solicitud ingresa por canal OGD<br>y se registra"]
    B --> C{"¿Contenido propio<br>de la carrera?"}
    C -- "Sí" --> D["Valida el contenido<br>con la Jefatura"]
    C -- "No" --> E["Prepara el anuncio"]
    D --> F["Publica en el curso 'Jefatura de Carrera'<br>con el rol APA-OGD"]
    E --> F
    F --> G["Registra el envío<br>(fecha, carrera, tema)"]
```
