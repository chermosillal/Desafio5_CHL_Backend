# Backend - Tienda de Joyas

API REST para la gestión de inventario de joyas con HATEOAS.

## Instalación

```bash
npm install
```

Configura el archivo `.env` con tus credenciales de PostgreSQL y ejecuta:

```bash
npm run dev
```

## Endpoints

### GET /joyas
Devuelve joyas con paginación, ordenamiento y estructura HATEOAS.

**Ejemplo:**
```
http://localhost:3000/joyas?limits=3&page=1&order_by=stock_ASC
```

### GET /joyas/filtros
Filtra joyas por precio, categoría y metal.

**Ejemplo:**
```
http://localhost:3000/joyas/filtros?precio_min=25000&categoria=aros&metal=plata
```
