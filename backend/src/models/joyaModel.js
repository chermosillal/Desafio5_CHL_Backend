import pool from '../../db/config.js';

// Modelo: Capa de acceso a datos para inventario de joyas
const JoyaModel = {
  // Obtener joyas con paginación y ordenamiento
  findAllWithPagination: async ({ limits = 10, page = 1, order_by = 'id_ASC' }) => {
    try {
      // Parsear el order_by (ej: "stock_ASC" -> campo: "stock", orden: "ASC")
      const [campo, orden] = order_by.split('_');
      const orderDirection = orden?.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
      
      // Validar campo de ordenamiento
      const camposValidos = ['id', 'nombre', 'categoria', 'metal', 'precio', 'stock'];
      const campoOrden = camposValidos.includes(campo) ? campo : 'id';

      // Calcular offset para paginación
      const limit = parseInt(limits) || 10;
      const offset = (parseInt(page) - 1) * limit;

      // Consultar total de registros
      const countQuery = 'SELECT COUNT(*) FROM inventario';
      const { rows: countRows } = await pool.query(countQuery);
      const totalJoyas = parseInt(countRows[0].count);

      // Consultar joyas con paginación
      const query = `
        SELECT * FROM inventario 
        ORDER BY ${campoOrden} ${orderDirection} 
        LIMIT $1 OFFSET $2
      `;
      const values = [limit, offset];
      const { rows } = await pool.query(query, values);

      return {
        joyas: rows,
        total: totalJoyas,
        page: parseInt(page),
        limit,
        totalPages: Math.ceil(totalJoyas / limit)
      };
    } catch (error) {
      console.error('Error al obtener joyas con paginación:', error.message);
      throw error;
    }
  },

  // Filtrar joyas con consultas personalizadas
  findWithFilters: async (filters) => {
    try {
      let query = 'SELECT * FROM inventario WHERE 1=1';
      const values = [];
      let paramCount = 1;

      if (filters.categoria) {
        query += ` AND categoria = $${paramCount}`;
        values.push(filters.categoria);
        paramCount++;
      }

      if (filters.metal) {
        query += ` AND metal = $${paramCount}`;
        values.push(filters.metal);
        paramCount++;
      }

      if (filters.precio_min) {
        query += ` AND precio >= $${paramCount}`;
        values.push(filters.precio_min);
        paramCount++;
      }

      if (filters.precio_max) {
        query += ` AND precio <= $${paramCount}`;
        values.push(filters.precio_max);
        paramCount++;
      }

      query += ' ORDER BY id';

      const { rows } = await pool.query(query, values);
      return rows;
    } catch (error) {
      console.error('Error al filtrar joyas:', error.message);
      throw error;
    }
  }
};

export default JoyaModel;
