# Mis videojuegos

Colección de videojuegos hecha con React, TypeScript y Vite.

Autor: Pedro.

## Instalación

```bash
npm install
npm run dev
```

Abrir la dirección que aparece en la terminal.

| Comando                | Uso                            |
| ---------------------- | ------------------------------ |
| `npm run test:run`     | Ejecutar las pruebas           |
| `npm run build`        | Comprobar los tipos y compilar |
| `npm run preview`      | Abrir la versión compilada     |
| `npm run lint`         | Comprobar errores con ESLint   |
| `npm run format`       | Dar formato con Prettier       |
| `npm run format:check` | Comprobar el formato           |

## Uso

Al empezar hay ocho juegos de ejemplo. Se pueden añadir, editar, borrar, marcar como completados y valorar. El formulario comprueba el título y el código al salir del campo y al enviar. El código tiene el formato GS-0000 y no puede repetirse.

La búsqueda por título se combina con el filtro de estado y la ordenación por título o valoración, en ambas direcciones. La tecla Escape vacía la búsqueda. Al seleccionar un juego aparecen su código, fecha y notas en el detalle.

Las estrellas muestran una valoración provisional al pasar el ratón; el clic guarda la valoración. El resumen muestra el total, los completados, la media y el número de juegos por género. La media incluye todos los juegos, también los que tienen cero.

La colección y el tema se conservan en el navegador. Si los datos guardados no se pueden leer o no tienen la estructura correcta, se cargan los ejemplos. Se pide confirmación antes de borrar un juego o vaciar la colección.

## Componentes

```text
App
├── Cabecera
├── SelectorTema
├── FormularioJuego
│   ├── Panel
│   └── Estrellas
├── Panel (colección)
│   ├── Buscador
│   └── ListaJuegos
│       └── TarjetaJuego
├── DetalleJuego
│   ├── Panel
│   └── Estrellas
└── Panel (resumen)
```

Hay diez componentes diferentes. Panel, TarjetaJuego y Estrellas se utilizan varias veces.

| Componente      | Estado propio                                                                                                  | Props                                                       |
| --------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| App             | Juegos, tema, selección, edición, formulario abierto, búsqueda, filtro, orden, dirección y errores de guardado | Ninguna                                                     |
| Cabecera        | Ninguno                                                                                                        | Ninguna                                                     |
| Panel           | Ninguno                                                                                                        | Título y children                                           |
| FormularioJuego | Campos del formulario y errores                                                                                | Juego que se edita, códigos usados, guardar y cancelar      |
| Estrellas       | Valor provisional al pasar el ratón o enfocar                                                                  | Valor, cambiar, etiqueta y tamaño                           |
| SelectorTema    | Ninguno                                                                                                        | Tema y cambiar                                              |
| Buscador        | Ninguno                                                                                                        | Texto, filtro, orden, dirección y funciones para cambiarlos |
| ListaJuegos     | Ninguno                                                                                                        | Juegos, id seleccionado, seleccionar y alternar             |
| TarjetaJuego    | Ninguno                                                                                                        | Juego, seleccionado, seleccionar y alternar                 |
| DetalleJuego    | Ninguno                                                                                                        | Juego, editar, borrar y valorar                             |

App guarda la lista compartida. Los hijos reciben los datos y llaman a las funciones del padre para modificarlos. Las actualizaciones usan arrays nuevos con map, filter o el operador de copia. El juego seleccionado se busca por su id; la lista visible y las estadísticas se calculan sin guardarlas en otro estado.

Se usa composición de componentes con Panel y children, y estado compartido en App con callbacks.

## Datos y funciones

`src/types.ts` define Juego y los datos del formulario. `src/data/games.ts` contiene los ocho ejemplos. Las carátulas están en `public/covers` y sus rutas en `src/data/covers.ts`.

Las cinco funciones de `src/utils/games.ts` validan el título, validan el código, buscan, ordenan y dan formato a la fecha. Reciben sus datos por parámetros y no modifican el estado.

La clase Coleccion calcula las estadísticas. El objeto almacen tiene las claves y los métodos para cargar y guardar juegos y tema.

## Objetos del lenguaje y del navegador

| Objeto       | Uso                                                                                |
| ------------ | ---------------------------------------------------------------------------------- |
| Array        | map, filter, find, findIndex, some, reduce, sort, every y comprobación con isArray |
| String       | trim, toLowerCase, includes y localeCompare                                        |
| Number       | Comprobar valoraciones enteras y fechas no válidas                                 |
| Date         | Generar la fecha de alta, comprobarla y mostrarla en español                       |
| JSON         | Convertir los juegos a texto y recuperarlos                                        |
| RegExp       | Comprobar título, código y formato de fecha                                        |
| window       | Confirmar borrados                                                                 |
| document     | Cambiar el título y el atributo del tema                                           |
| localStorage | Guardar juegos y tema en claves distintas                                          |

## Más allá del tutorial

| Componente propio | Funcionalidad                                        | Dónde                                                |
| ----------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| DetalleJuego      | Seleccionar un juego y mostrar código, fecha y notas | `src/components/GameDetail.tsx:13`                   |
| Buscador          | Buscar y ordenar junto con el filtro                 | `src/components/SearchToolbar.tsx:14`                |
| Estrellas         | Valorar con previsualización y estado local          | `src/components/StarRating.tsx:10`                   |
| SelectorTema      | Cambiar entre claro y oscuro, con persistencia       | `src/components/ThemeToggle.tsx:8`, `src/App.tsx:32` |

La edición reutiliza FormularioJuego con sus valores iniciales y las mismas validaciones. Se abre desde `src/App.tsx:74` y se guarda con map en `src/App.tsx:48`. Cancelar cierra el formulario sin guardar.

## Pruebas y depuración

Hay 19 pruebas con Vitest y React Testing Library:

- `src/test/components.test.tsx`: props y callbacks, lista vacía, errores del formulario, alta, detalle, edición, cancelación, búsqueda combinada, estrellas, tema y confirmaciones.
- `src/test/domain.test.ts`: búsqueda, ordenación sin modificar los datos, estadísticas, colección vacía, persistencia, JSON incorrecto y estructura incorrecta.

Para depurar se puede poner un punto de interrupción en guardarJuego y revisar los juegos en las herramientas del navegador. Las claves de localStorage son gameshelf.juegos y gameshelf.tema.

## Criterios de evaluación

| Criterio                           | Fichero y línea                                                           |
| ---------------------------------- | ------------------------------------------------------------------------- |
| RA 3 a) Objetos predefinidos       | `src/utils/games.ts:4`, `src/services/storage.ts:13`                      |
| RA 3 b) Ventana y documento        | `src/App.tsx:27`, `src/services/storage.ts:11`                            |
| RA 3 c) Modificar el documento     | `src/App.tsx:29`, `src/App.tsx:34`                                        |
| RA 3 d) Contenido dinámico         | `src/components/GameList.tsx:20`, `src/components/GameDetail.tsx:13`      |
| RA 3 e) Interactuar con el usuario | `src/App.tsx:79`, `src/App.tsx:90`                                        |
| RA 3 f) Varias ventanas            | No se evalúa en esta práctica                                             |
| RA 3 g) Almacenamiento             | `src/services/storage.ts:9`, `src/App.tsx:15`                             |
| RA 3 h) Depuración y documentación | `src/test/domain.test.ts:40` y este README                                |
| RA 4 a) Funciones predefinidas     | `src/utils/games.ts:14`, `src/domain/GameCollection.ts:15`                |
| RA 4 b) Funciones propias          | `src/utils/games.ts:4`                                                    |
| RA 4 c) Actualizaciones de arrays  | `src/App.tsx:48`, `src/App.tsx:103`                                       |
| RA 4 d) Creación de arrays         | `src/data/games.ts:12`                                                    |
| RA 4 e) Operaciones agregadas      | `src/domain/GameCollection.ts:11`, `src/utils/games.ts:21`                |
| RA 4 f) Orientación a objetos      | `src/domain/GameCollection.ts:4`                                          |
| RA 4 g) Estructura de objetos      | `src/types.ts:4`                                                          |
| RA 4 h) Métodos y propiedades      | `src/domain/GameCollection.ts:5`, `src/services/storage.ts:5`             |
| RA 4 i) Uso de objetos propios     | `src/App.tsx:46`                                                          |
| RA 4 j) Patrones                   | `src/components/Panel.tsx:8`, `src/App.tsx:167`                           |
| RA 4 k) Pruebas y documentación    | `src/test/domain.test.ts:8` y este README                                 |
| RA 5 a) Eventos en JSX             | `src/components/GameForm.tsx:58`                                          |
| RA 5 b) Objeto evento tipado       | `src/components/GameForm.tsx:38`, `src/components/SearchToolbar.tsx:24`   |
| RA 5 c) Tipos de eventos           | `src/components/StarRating.tsx:19`, `src/components/SearchToolbar.tsx:34` |
| RA 5 d) Captura y uso de eventos   | `src/components/GameCard.tsx:32`                                          |
| RA 5 e) Formulario controlado      | `src/components/GameForm.tsx:16`                                          |
| RA 5 f) Validación por eventos     | `src/components/GameForm.tsx:38`, `src/components/GameForm.tsx:65`        |
| RA 5 g) Expresiones regulares      | `src/utils/games.ts:4`, `src/utils/games.ts:9`                            |
| RA 5 h) Pruebas y documentación    | `src/test/components.test.tsx:41` y este README                           |
