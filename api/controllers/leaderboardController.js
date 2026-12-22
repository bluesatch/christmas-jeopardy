const pool = require('../config/db');

exports.getTopScores = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const [rows] = await pool.execute(
      `SELECT p.name, gp.final_score, g.ended_at
       FROM game_players gp
       JOIN players p ON gp.player_id = p.id
       JOIN games g ON gp.game_id = g.id
       WHERE g.ended_at IS NOT NULL
       ORDER BY gp.final_score DESC
       LIMIT ${Number(limit)}`
    );
    res.json(rows);
  } catch (err) { next(err); }
};
