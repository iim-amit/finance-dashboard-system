const jwt = require('jsonwebtoken');
const db = require('../db');

const JWT_SECRET = 'super_secret_finance_key_123';

const authenticate = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing or invalid token' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(decoded.id);
    if (!user || user.status === 'inactive') {
      return res.status(403).json({ error: 'Forbidden: User is inactive or deleted' });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Unauthorized: Token expired or invalid' });
  }
};

const requireRole = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        error: `Forbidden: Requires one of roles: ${roles.join(', ')}` 
      });
    }
    next();
  };
};

module.exports = { authenticate, requireRole };