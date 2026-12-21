const pool = require('../config/db');

exports.getAll = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM categories ORDER BY name');
    res.json(rows);
  } catch (err) { next(err); }
};

exports.getRandom = async (req, res, next) => {
  try {
    const count = parseInt(req.query.count) || 5;

    // Get random categories
    const [cats] = await pool.execute(
      `SELECT * FROM categories ORDER BY RAND() LIMIT ${Number(count)}`
    );

    // For each category, pick one random clue per difficulty tier
    const result = [];
    for (const cat of cats) {
      const clues = [];
      for (let d = 1; d <= 5; d++) {
        const [rows] = await pool.execute(
          'SELECT * FROM clues WHERE category_id = ? AND difficulty = ? ORDER BY RAND() LIMIT 1',
          [cat.id, d]
        );
        if (rows.length) clues.push(rows[0]);
      }

      result.push({
        id: cat.id,
        name: cat.name,
        clues: clues.map(c => ({
          id: c.id,
          difficulty: c.difficulty,
          value: c.difficulty * 200,
          clue: c.clue_text,
          answer: c.answer
        }))
      });
    }

    res.json(result);
  } catch (err) { next(err); }
};
