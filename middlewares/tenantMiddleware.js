function tenantMiddleware(req, res, next) {
  // ensure authenticated user
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  // attach tenantId for downstream usage
  req.tenantId = req.user.tenantId;
  next();
}

module.exports = tenantMiddleware;
function tenantMiddleware(req, res, next) {
  // Expect tenant id in header `x-tenant-id` for multi-tenant scoping
  const tenantId = req.headers['x-tenant-id'] || (req.user && req.user.tenantId);
  if (!tenantId) return res.status(400).json({ error: 'Tenant not provided' });
  req.tenantId = tenantId;
  next();
}

module.exports = tenantMiddleware;
