const { verifyAccess } = require('../utils/jwtService');
const { User, Role } = require('../models');

async function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: 'Missing auth header' });
  const parts = header.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ error: 'Invalid auth header' });
  try {
    const payload = verifyAccess(parts[1]);
    const user = await User.findByPk(payload.id, { include: [Role] });
    if (!user) return res.status(401).json({ error: 'User not found' });
    req.user = user;
    req.auth = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

module.exports = authMiddleware;
