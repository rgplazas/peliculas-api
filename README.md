# 🎬 Peliculas API

API REST para catálogo de películas - Proyecto Programación III UTN

## Características

- CRUD completo de películas
- Subida de imágenes (posters)
- Filtros por género y título
- Datos en memoria (no requiere base de datos)
- CORS habilitado

## Tecnologías

- Node.js
- Express
- Multer (subida de archivos)
- UUID (generación de IDs)
- CORS

## Instalación

```bash
npm install
```

## Ejecución

```bash
# Desarrollo
npm run dev

# Producción
npm start
```

## Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/` | Información de la API |
| GET | `/api/peliculas` | Listar todas (filtros: `?genero=Accion&titulo=Matrix`) |
| GET | `/api/peliculas/:id` | Obtener una película |
| POST | `/api/peliculas` | Crear película (form-data: titulo, director, anio, genero, puntuacion, poster) |
| PUT | `/api/peliculas/:id` | Modificar película |
| DELETE | `/api/peliculas/:id` | Eliminar película |

## Géneros disponibles

- Accion
- Animacion
- Ciencia Ficcion
- Crimen
- Drama
- Comedia
- Terror
- Romance

## Estructura de datos

```json
{
  "_id": "string",
  "titulo": "string",
  "director": "string",
  "anio": number,
  "genero": "string",
  "puntuacion": number,
  "poster": "string",
  "__v": 0
}
```

## Deploy

Configurado para Render.com mediante `render.yaml`.
