# API REST - Tienda de Joyas

API REST para gestión de inventario de joyas con HATEOAS, paginación y filtros.

## Tecnologías

- Node.js + Express
- PostgreSQL
- HATEOAS

## Estructura

```
backend/          # Código de la API
├── src/          # Código fuente
├── db/           # Configuración y scripts SQL
└── routes/       # Definición de endpoints
```

## Instalación

```bash
cd backend
npm install
```

Configura el archivo `.env` en la carpeta `backend/` y ejecuta:

```bash
npm run dev
```

## Endpoints

- `GET /joyas` - Lista con paginación y HATEOAS
- `GET /joyas/filtros` - Filtrado por precio, categoría y metal

Ver más detalles en [backend/README.md](backend/README.md)
