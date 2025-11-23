// Middleware para generar reportes de consultas a las rutas
const reporteConsultas = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const route = req.originalUrl;
  const params = JSON.stringify(req.query);

  console.log(`
═══════════════════════════════════════════════
📊 REPORTE DE CONSULTA
═══════════════════════════════════════════════
🕐 Fecha y hora: ${timestamp}
🔗 Ruta consultada: ${method} ${route}
📋 Parámetros: ${params}
═══════════════════════════════════════════════
  `);

  next();
};

export default reporteConsultas;
