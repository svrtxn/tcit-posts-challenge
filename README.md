# TCIT Posts Challenge

Aplicación para crear y listar posts. Tiene un frontend en React/TypeScript y una API REST desarrollada con Node.js, Express y PostgreSQL.

Desarrollado por Steffi Ryser.

## Tecnologías

- Frontend: React 19, Redux Toolkit y Vite
- Backend: Node.js, Express 5 y TypeScript
- Base de datos: PostgreSQL
- Validación: Zod
- Pruebas: Vitest y Supertest

## Requisitos

- Node.js y npm
- PostgreSQL

## Instalación

Desde la raíz del proyecto, instala las dependencias del backend:

```powershell
npm install
```

Luego instala las dependencias del frontend:

```powershell
npm install --prefix client
```

## Configuración

Crea `server/.env` con la configuración local:

```env
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://USUARIO:CONTRASENA@localhost:5432/tcit_posts
```

En PostgreSQL crea la base de datos `tcit_posts` y la tabla:

```sql
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

Para conectar el frontend a la API, usa `client/.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

## Ejecución

Backend — terminal 1:

```powershell
npm run build
npm start
```

Frontend — terminal 2:

```powershell
npm run dev --prefix client
```

El frontend queda disponible en `http://localhost:5173` y la API en `http://localhost:3000`.

## API

### Endpoints

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/api/health` | Comprueba que la API está activa |
| `GET` | `/api/posts` | Lista los posts ordenados por creación descendente |
| `POST` | `/api/posts` | Crea un post |

### Modelo Post

```json
{
  "id": "uuid",
  "name": "Nombre",
  "description": "Descripción",
  "createdAt": "2026-12-04T00:10:23.971Z"
}
```

Para `POST /api/posts`, el body espera:

```json
{
  "name": "Nombre",
  "description": "Descripción"
}
```

Respuestas principales: `200` para consultas, `201` al crear, `400` para datos inválidos y `500` ante errores internos.

## Comandos

```powershell
npm test          # Ejecuta las pruebas del backend
npm run build     # Compila el backend
npm start         # Ejecuta la compilación
npm run lint --prefix client
npm run build --prefix client
```