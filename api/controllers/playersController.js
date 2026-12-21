const pool = require('../config/db');

exports.getAll = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM players ORDER BY name');
    res.json(rows);
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM players WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Player not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name?.trim()) return res.status(400).json({ error: 'Name is required' });
    const [result] = await pool.execute(
      'INSERT INTO players (name) VALUES (?)',
      [name.trim()]
    );
    res.status(201).json({ id: result.insertId, name: name.trim() });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Player already exists' });
    next(err);
  }
};

exports.getOrCreate = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name?.trim()) return res.status(400).json({ error: 'Name is required' });
    const trimmed = name.trim();

    const [existing] = await pool.execute('SELECT * FROM players WHERE name = ?', [trimmed]);
    if (existing.length) return res.json(existing[0]);

    const [result] = await pool.execute('INSERT INTO players (name) VALUES (?)', [trimmed]);
    res.status(201).json({ id: result.insertId, name: trimmed });
  } catch (err) { next(err); }
};
