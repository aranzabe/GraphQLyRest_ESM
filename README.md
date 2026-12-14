# Ejemplo: convivencia de GraphQL y API REST

Este proyecto muestra cómo una misma aplicación Node/Express puede exponer **dos interfaces** para gestionar los mismos datos:

- una **API REST** clásica en `/api/`
- una **API GraphQL** en `/graphql`
- un **cliente web** estático en `/` para probar ambas

La idea principal es que REST y GraphQL conviven en el mismo servidor y comparten la misma lógica/datos de personas.

## Qué gestiona el ejemplo

La entidad es `Persona`:

- `id` (Int)
- `nombre` (String)
- `edad` (Int)

Los datos se guardan en memoria (array en `database/basededatos.js`), no en una base de datos real. Al reiniciar el servidor, se vuelven a los valores iniciales.

## Estructura del proyecto

- `app/app.js`: punto de entrada. Crea e inicia el servidor.
- `app/server.js`: configura Express, CORS, JSON, estáticos, rutas REST y Apollo Server.
- `routes/userRoutes.js`: rutas REST (`GET/POST/PUT/DELETE`).
- `controllers/controlador.js`: controladores HTTP de la API REST.
- `typeDefs/typeDefs.js`: esquema GraphQL (tipos, queries y mutations).
- `resolvers/resolvers.js`: resolvers GraphQL (qué hacer en cada query/mutation).
- `database/basededatos.js`: "persistencia" en memoria y operaciones CRUD.
- `models/Persona.js`: clase/modelo de persona.
- `middlewares/middleware.js`: middleware `enLimite` (usado en rutas REST).
- `public/index.html`: cliente web para probar GraphQL y REST.

## Cómo arranca

1. Se ejecuta `app/app.js`.
2. `Server` (en `app/server.js`):
   - crea la app Express
   - aplica middlewares (`cors`, `express.json()`, `express.static('public')`)
   - monta las rutas REST en `/api/`
   - crea un `ApolloServer` con `typeDefs` y `resolvers`
   - arranca Apollo y lo monta en `/graphql`
3. El servidor escucha en `http://localhost:9090` (según `.env`).

En consola se muestran las URLs:
- GraphQL: `http://localhost:9090/graphql`
- REST: `http://localhost:9090/api/`
- Cliente: `http://localhost:9090/`

## Convivencia REST + GraphQL

Ambas APIs usan las **mismas funciones** de `database/basededatos.js`:

- `getPersonas()`
- `getPersona(id)`
- `addPersona(persona)`
- `updatePersona(id, persona)`
- `removePersona(id)`

Esto hace que los cambios sean visibles desde los dos lados:

- si creas una persona por REST, aparecerá al consultarla por GraphQL
- si eliminas por GraphQL, ya no estará disponible en REST

La diferencia no está en los datos, sino en **la forma de exponer y consumir** la operación.

## API REST

Base: `/api/`

| Método | Ruta | Qué hace | Código típico |
|---|---|---|---|
| GET | `/api/` | Lista todas las personas | 200 |
| GET | `/api/:id` | Obtiene una persona por id | 200 / 404 |
| POST | `/api/` | Crea una persona (`id`, `nombre`, `edad` en body) | 201 / 500 |
| PUT | `/api/:id` | Actualiza una persona | 202 / 404 |
| DELETE | `/api/:id` | Elimina una persona | 202 / 404 |

Notas REST:
- Los controladores están en `controllers/controlador.js`.
- `PUT` y `DELETE` pasan por el middleware `enLimite`.
- Las respuestas incluyen mensajes y, en varios casos, el listado actual (`valores`).

## API GraphQL

Endpoint: `/graphql`

### Esquema (typeDefs)

- **Query**
  - `personas: [Persona]`
  - `persona(id: Int!): Persona`
- **Mutation**
  - `agregarPersona(id:Int!, nombre: String!, edad: Int!): Persona`
  - `eliminarPersona(id: Int!): Boolean`
  - `actualizarPersona(id: Int!, nombre: String, edad: Int): Persona`

### Resolvers

Los resolvers (`resolvers/resolvers.js`) traducen cada operación GraphQL a la función correspondiente de la "base de datos" en memoria.

Ejemplo de consulta:

```graphql
query {
  personas {
    id
    nombre
    edad
  }
}
```

Ejemplo de mutación:

```graphql
mutation($id: Int!, $nombre: String!, $edad: Int!) {
  agregarPersona(id: $id, nombre: $nombre, edad: $edad) {
    id
    nombre
    edad
  }
}
```

## Cliente web (`public/index.html`)

La página servida en `/` permite probar ambos estilos desde el navegador:

- panel **GraphQL**: lanza `query`/`mutation` con `fetch` a `/graphql`
- panel **REST**: lanza peticiones `GET/POST/PUT/DELETE` a `/api/`

Así se puede comparar fácilmente:
- en REST eliges recurso + método HTTP
- en GraphQL envías una consulta/mutación al único endpoint `/graphql` pidiendo solo los campos que necesitas

## Detalles importantes del ejemplo

- **Datos en memoria**: compartidos por REST y GraphQL durante la ejecución.
- **Sin persistencia**: al reiniciar se pierden los cambios.
- **Validación básica**: hay comprobaciones simples (ID existente, persona no encontrada, etc.).
- **Middleware `enLimite`**: comprueba el índice recibido en `:id` contra el array; es una validación didáctica y depende de la posición en memoria (no del ID como clave en todos los casos).
- **Configuración**: puerto y URL en `.env` (`PORT=9090`, `URL="http://localhost"`).

## Ejecución rápida

```bash
npm install
npx nodemon app/app.js
```

Luego abre:

- `http://localhost:9090/` para el cliente de pruebas
- `http://localhost:9090/graphql` para probar GraphQL directamente
- `http://localhost:9090/api/` para la API REST
