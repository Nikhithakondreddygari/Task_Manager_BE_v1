function roleMiddleware(allowedRoles = []) {
  return (req, res, next) => {
    const user = req.user;
    if (!user) return res.status(401).json({ error: 'Missing user' });
    if (!allowedRoles || allowedRoles.length === 0) return next();
    const roleName = req.user.Role ? req.user.Role.name : null;
    if (allowedRoles.includes(roleName)) return next();
    return res.status(403).json({ error: 'Forbidden' });
  };
}

module.exports = roleMiddleware;
