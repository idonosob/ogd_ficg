# 8 · Información e indicadores

<span class="area area--c">C · Información y reportería</span> <span class="estado estado--pendiente">Pendiente de resolver</span>

Levantamiento de información e indicadores académicos, entregados listos a las carreras como insumo para sus decisiones y órganos colegiados.

## Ficha del procedimiento

!!! hara "Qué hará la OGD"
    - Levanta información e indicadores y los entrega listos a las carreras.
    - Insumos para comités curriculares, consejos de carrera y seguimiento.

!!! operara "Cómo operará — sistemas y accesos"
    - Fuentes: Banner / Argos, BI y bases académicas, con apoyo del Ingeniero de Datos.

!!! nohara "Qué no hará — quién resuelve"
    - No preside el Comité Curricular ni el Consejo de Carrera → **Jefatura**.
    - No toma actas de esas sesiones → **Jefe de Carrera**.

!!! pendiente "Pendiente de resolver"
    - Periodicidad de la información que se entregará — definir con las carreras.

## Paso a paso

!!! warning "Borrador propuesto"
    Este paso a paso es una propuesta de trabajo; la periodicidad de las entregas debe definirse con cada carrera.

1. **Definición.** Con cada carrera se define el set de información e indicadores a entregar y su periodicidad (pendiente de resolver).
2. **Extracción.** Según el calendario acordado, la OGD extrae los datos desde Banner / Argos, BI y las bases académicas, con apoyo del Ingeniero de Datos.
3. **Consolidación.** Consolida y revisa la consistencia de los datos, registrando la fecha de corte de cada extracción.
4. **Preparación.** Prepara el entregable en el formato estándar por carrera: indicadores, tablas y observaciones.
5. **Entrega.** Entrega el informe a la Jefatura de Carrera (y al comité o consejo cuando corresponda) y registra la entrega.
6. **Uso.** La carrera interpreta la información y toma sus decisiones; la OGD no participa de la decisión ni preside los órganos colegiados.

## Diagrama de flujo

```mermaid
flowchart TD
    A["Acuerdo con la carrera:<br>set de indicadores y periodicidad"] --> B["OGD extrae datos<br>(Banner/Argos, BI, bases académicas)"]
    B --> C["Consolida y valida consistencia<br>con fecha de corte"]
    C --> D["Prepara el entregable estándar<br>por carrera"]
    D --> E["Entrega a la Jefatura /<br>comités y consejos"]
    E --> F["La carrera interpreta y decide<br>(la OGD no participa de la decisión)"]
    E --> G["Registra la entrega"]
```
