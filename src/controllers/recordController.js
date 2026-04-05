const db = require('../db');

exports.getRecords = (req, res) => {
  const { type, category, search, page = 1, limit = 10 } = req.query;
  const offset = (page - 1) * limit;
  
  let query = 'SELECT * FROM records WHERE deleted_at IS NULL';
  let params = [];

  if (type) {
    query += ' AND type = ?';
    params.push(type);
  }
  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }
  if (search) {
    query += ' AND (notes LIKE ? OR category LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  query += ' ORDER BY date DESC LIMIT ? OFFSET ?';
  params.push(parseInt(limit), parseInt(offset));

  const records = db.prepare(query).all(...params);
  const totalCount = db.prepare('SELECT COUNT(*) as count FROM records WHERE deleted_at IS NULL').get().count;

  res.json({
    data: records,
    meta: {
      total: totalCount,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(totalCount / limit)
    }
  });
};

exports.createRecord = (req, res) => {
  const { amount, type, category, date, notes } = req.body;

  if (typeof amount !== 'number' || amount <= 0) return res.status(400).json({ error: 'Valid positive amount is required' });
  if (!['income', 'expense'].includes(type)) return res.status(400).json({ error: 'Type must be income or expense' });

  const stmt = db.prepare('INSERT INTO records (amount, type, category, date, notes, created_by) VALUES (?, ?, ?, ?, ?, ?)');
  const info = stmt.run(amount, type, category, date, notes, req.user.id);
  res.status(201).json({ id: info.lastInsertRowid, message: 'Record created successfully' });
};

exports.updateRecord = (req, res) => {
  const { id } = req.params;
  const { amount, type, category, date, notes } = req.body;

  const fields = [];
  const values = [];
  
  if (amount) { fields.push('amount = ?'); values.push(amount); }
  if (type) { fields.push('type = ?'); values.push(type); }
  if (category) { fields.push('category = ?'); values.push(category); }
  if (date) { fields.push('date = ?'); values.push(date); }
  if (notes !== undefined) { fields.push('notes = ?'); values.push(notes); }

  if (fields.length === 0) return res.status(400).json({ error: 'No fields provided for update' });

  const query = `UPDATE records SET ${fields.join(', ')} WHERE id = ? AND deleted_at IS NULL`;
  values.push(id);

  const info = db.prepare(query).run(...values);
  
  if (info.changes === 0) return res.status(404).json({ error: 'Record not found or deleted' });
  res.json({ message: 'Record updated successfully' });
};

exports.deleteRecord = (req, res) => {
  const { id } = req.params;
  const info = db.prepare("UPDATE records SET deleted_at = datetime('now') WHERE id = ? AND deleted_at IS NULL").run(id);
  
  if (info.changes === 0) return res.status(404).json({ error: 'Record not found or already deleted' });
  res.json({ message: 'Record deleted successfully (Soft Delete)' });
};