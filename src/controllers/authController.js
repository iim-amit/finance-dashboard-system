const jwt = require('jsonwebtoken');
const db = require('../db');

const JWT_SECRET = 'super_secret_finance_key_123'; 

exports.login = (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  // FIX: Use single quotes for the string literal 'active'
  const user = db.prepare("SELECT * FROM users WHERE email = ? AND status = 'active'").get(email);

  if (!user) {
    return res.status(401).json({ error: 'Invalid or inactive user' });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  res.json({
    message: 'Login successful',
    token,
    user: { id: user.id, name: user.name, role: user.role }
  });
};