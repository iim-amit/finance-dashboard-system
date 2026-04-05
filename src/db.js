// const Database = require('better-sqlite3');

// // Creates a local SQLite file. Use ':memory:' for a purely in-memory DB.
// const db = new Database('finance.db', { verbose: console.log });

// // Enable foreign keys
// db.pragma('journal_mode = WAL');

// // Initialize Schema
// db.exec(`
//   CREATE TABLE IF NOT EXISTS users (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     name TEXT NOT NULL,
//     email TEXT UNIQUE NOT NULL,
//     role TEXT CHECK(role IN ('Viewer', 'Analyst', 'Admin')) NOT NULL,
//     status TEXT CHECK(status IN ('active', 'inactive')) DEFAULT 'active'
//   );

//   CREATE TABLE IF NOT EXISTS records (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     amount REAL NOT NULL,
//     type TEXT CHECK(type IN ('income', 'expense')) NOT NULL,
//     category TEXT NOT NULL,
//     date TEXT NOT NULL,
//     notes TEXT,
//     created_by INTEGER,
//     FOREIGN KEY(created_by) REFERENCES users(id)
//   );
// `);

// // Seed initial Admin user if the table is empty
// const adminExists = db.prepare('SELECT id FROM users WHERE email = ?').get('admin@finance.com');
// if (!adminExists) {
//   db.prepare(`INSERT INTO users (name, email, role, status) VALUES (?, ?, ?, ?)`).run(
//     'Super Admin', 'admin@finance.com', 'Admin', 'active'
//   );
// }

// module.exports = db;



const Database = require('better-sqlite3');

// Creates a local SQLite file.
const db = new Database('finance.db', { verbose: console.log });

// Enable foreign keys and WAL mode for better performance
db.pragma('journal_mode = WAL');

// Initialize Schema
// Inside src/db.js
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role TEXT CHECK(role IN ('Viewer', 'Analyst', 'Admin')) NOT NULL,
    status TEXT CHECK(status IN ('active', 'inactive')) DEFAULT 'active'
  );

  CREATE TABLE IF NOT EXISTS records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    amount REAL NOT NULL,
    type TEXT CHECK(type IN ('income', 'expense')) NOT NULL,
    category TEXT NOT NULL,
    date TEXT NOT NULL,
    notes TEXT,
    created_by INTEGER,
    deleted_at TEXT DEFAULT NULL, -- NEW: Soft delete timestamp
    FOREIGN KEY(created_by) REFERENCES users(id)
  );
`);

// Seed initial Admin user if the table is empty
const adminExists = db.prepare('SELECT id FROM users WHERE email = ?').get('admin@finance.com');
if (!adminExists) {
  db.prepare(`INSERT INTO users (name, email, role, status) VALUES (?, ?, ?, ?)`).run(
    'Super Admin', 'admin@finance.com', 'Admin', 'active'
  );
}

module.exports = db;