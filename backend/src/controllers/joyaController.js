import JoyaModel from '../models/joyaModel.js';

// Controlador: Lógica de negocio y manejo de peticiones para joyas
const JoyaController = {
  // GET /joyas - Obtener joyas con paginación y HATEOAS
  getAllJoyas: async (req, res) => {
    try {
      const { limits, page, order_by } = req.query;
      
      const result = await JoyaModel.findAllWithPagination({ 
        limits, 
        page, 
        order_by 
      });

      // Construir URL base
      const protocol = req.protocol;
      const host = req.get('host');
      const baseUrl = `${protocol}://${host}${req.path}`;

      // Construir query params
      const buildUrl = (pageNum) => {
        const params = new URLSearchParams();
        if (limits) params.append('limits', limits);
        if (pageNum) params.append('page', pageNum);
        if (order_by) params.append('order_by', order_by);
        return `${baseUrl}?${params.toString()}`;
      };

      // Estructura HATEOAS
      const response = {
        total: result.total,
        totalPages: result.totalPages,
        currentPage: result.page,
        pageSize: result.limit,
        results: result.joyas.map(joya => ({
          name: joya.nombre,
          href: `${protocol}://${host}/joyas/${joya.id}`
        })),
        links: {
          self: buildUrl(result.page),
          first: buildUrl(1),
          last: buildUrl(result.totalPages),
          ...(result.page > 1 && { prev: buildUrl(result.page - 1) }),
          ...(result.page < result.totalPages && { next: buildUrl(result.page + 1) })
        }
      };

      res.json(response);
    } catch (error) {
      console.error('Error en GET /joyas:', error.message);
      res.status(500).json({ 
        error: 'Error al obtener las joyas', 
        detalle: error.message 
      });
    }
  },

  // GET /joyas/filtros - Obtener joyas con filtros
  getJoyasConFiltros: async (req, res) => {
    try {
      const { categoria, metal, precio_min, precio_max } = req.query;
      
      const filters = {
        categoria,
        metal,
        precio_min: precio_min ? parseInt(precio_min) : null,
        precio_max: precio_max ? parseInt(precio_max) : null
      };

      const joyas = await JoyaModel.findWithFilters(filters);
      res.json(joyas);
    } catch (error) {
      console.error('Error en GET /joyas/filtros:', error.message);
      res.status(500).json({ 
        error: 'Error al filtrar joyas', 
        detalle: error.message 
      });
    }
  }
};

export default JoyaController;
