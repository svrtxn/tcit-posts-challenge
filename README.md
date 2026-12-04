# TCIT Posts

Aplicación para crear y consultar posts. Incluye una interfaz en React y una API conectada a PostgreSQL.

## Para ejecutar

Necesitas Node.js, npm y PostgreSQL. Instala las dependencias desde la raíz:

```powershell
npm install --prefix server
npm install --prefix client
```

Copia `server/.env.example` a `server/.env` y configura la conexión a PostgreSQL. Crea la base de datos `tcit_posts` y ejecuta el script `server/migrations/001_create_posts.sql`.

En una terminal inicia la API:

```powershell
npm run dev --prefix server
```

En otra, inicia la aplicación:

```powershell
npm run dev --prefix client
```

Abre `http://localhost:5173`. La API corre en `http://localhost:3000`.

## API

- `GET /api/posts`: lista los posts.
- `POST /api/posts`: crea un post con `name` y `description`.
- `DELETE /api/posts/:id`: elimina el post y devuelve el post eliminado.

La especificación OpenAPI está en [docs/openapi.yaml](docs/openapi.yaml).

El frontend usa `http://localhost:3000/api` por defecto. Para cambiarlo, configura `VITE_API_URL` en `client/.env`.
