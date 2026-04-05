const db = require('../db');

exports.getSummary = (req, res) => {
  const totals = db.prepare(`
    SELECT 
      SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) as totalIncome,
      SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) as totalExpenses
    FROM records
    WHERE deleted_at IS NULL
  `).get();

  const totalIncome = totals.totalIncome || 0;
  const totalExpenses = totals.totalExpenses || 0;
  const netBalance = totalIncome - totalExpenses;

  const categoryTotals = db.prepare(`
    SELECT category, SUM(amount) as total
    FROM records
    WHERE type = 'expense' AND deleted_at IS NULL
    GROUP BY category
    ORDER BY total DESC
  `).all();

  const recentActivity = db.prepare(`
    SELECT * FROM records WHERE deleted_at IS NULL ORDER BY date DESC LIMIT 5
  `).all();

  const monthlyTrends = db.prepare(`
    SELECT 
      strftime('%Y-%m', date) as month,
      SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) as income,
      SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) as expense
    FROM records
    WHERE deleted_at IS NULL
    GROUP BY month
    ORDER BY month ASC
    LIMIT 12
  `).all();

  res.json({
    summary: { totalIncome, totalExpenses, netBalance },
    categoryBreakdown: categoryTotals,
    recentActivity,
    trends: monthlyTrends
  });
};