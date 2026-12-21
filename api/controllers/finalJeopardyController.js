const pool = require('../config/db');

exports.getRandom = async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM final_jeopardy_clues ORDER BY RAND() LIMIT 1'
    );
    if (!rows.length) return res.status(404).json({ error: 'No Final Jeopardy clues found' });
    const row = rows[0];
    res.json({
      id: row.id,
      category: row.category_name,
      clue: row.clue_text,
      answer: row.answer
    });
  } catch (err) { next(err); }
};

exports.getAll = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM final_jeopardy_clues ORDER BY id');
    res.json(rows);
  } catch (err) { next(err); }
};
