// const db = require('../db');

// exports.getAllUsers = (req, res) => {
//   const users = db.prepare('SELECT * FROM users').all();
//   res.json(users);
// };

// exports.createUser = (req, res) => {
//   const { name, email, role, status } = req.body;
//   if (!name || !email || !role) {
//     return res.status(400).json({ error: 'Name, email, and role are required' });
//   }

//   try {
//     const stmt = db.prepare('INSERT INTO users (name, email, role, status) VALUES (?, ?, ?, ?)');
//     const info = stmt.run(name, email, role, status || 'active');
//     res.status(201).json({ id: info.lastInsertRowid, name, email, role });
//   } catch (err) {
//     if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
//       return res.status(400).json({ error: 'Email already exists' });
//     }
//     throw err;
//   }
// };


const db = require('../db');

exports.getAllUsers = (req, res) => {
  const users = db.prepare('SELECT * FROM users').all();
  res.json(users);
};

exports.createUser = (req, res) => {
  const { name, email, role, status } = req.body;
  if (!name || !email || !role) {
    return res.status(400).json({ error: 'Name, email, and role are required' });
  }

  try {
    const stmt = db.prepare('INSERT INTO users (name, email, role, status) VALUES (?, ?, ?, ?)');
    const info = stmt.run(name, email, role, status || 'active');
    res.status(201).json({ id: info.lastInsertRowid, name, email, role });
  } catch (err) {
    if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    throw err;
  }
};