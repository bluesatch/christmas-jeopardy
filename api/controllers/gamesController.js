const pool = require('../config/db');

exports.getAll = async (req, res, next) => {
  try {
    const [games] = await pool.execute(
      `SELECT g.*, fj.category_name AS final_category
       FROM games g
       LEFT JOIN final_jeopardy_clues fj ON g.final_clue_id = fj.id
       ORDER BY g.started_at DESC`
    );

    for (const game of games) {
      const [players] = await pool.execute(
        `SELECT gp.*, p.name FROM game_players gp
         JOIN players p ON gp.player_id = p.id
         WHERE gp.game_id = ? ORDER BY gp.final_score DESC`,
        [game.id]
      );
      game.players = players;
    }

    res.json(games);
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const [games] = await pool.execute('SELECT * FROM games WHERE id = ?', [req.params.id]);
    if (!games.length) return res.status(404).json({ error: 'Game not found' });
    const game = games[0];

    const [players] = await pool.execute(
      `SELECT gp.*, p.name FROM game_players gp
       JOIN players p ON gp.player_id = p.id
       WHERE gp.game_id = ? ORDER BY gp.final_score DESC`,
      [game.id]
    );

    const [categories] = await pool.execute(
      `SELECT gc.board_position, c.id, c.name FROM game_categories gc
       JOIN categories c ON gc.category_id = c.id
       WHERE gc.game_id = ? ORDER BY gc.board_position`,
      [game.id]
    );

    const [results] = await pool.execute(
      `SELECT gr.*, p.name AS player_name, cl.clue_text, cl.answer
       FROM game_results gr
       JOIN players p ON gr.player_id = p.id
       JOIN clues cl ON gr.clue_id = cl.id
       WHERE gr.game_id = ? ORDER BY gr.answered_at`,
      [game.id]
    );

    res.json({ ...game, players, categories, results });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { playerIds, categoryIds, finalClueId } = req.body;

    if (!playerIds?.length) return res.status(400).json({ error: 'playerIds required' });
    if (!categoryIds?.length) return res.status(400).json({ error: 'categoryIds required' });

    const [gameResult] = await pool.execute(
      'INSERT INTO games (final_clue_id) VALUES (?)',
      [finalClueId || null]
    );
    const gameId = gameResult.insertId;

    // Insert game players
    for (const playerId of playerIds) {
      await pool.execute(
        'INSERT INTO game_players (game_id, player_id) VALUES (?, ?)',
        [gameId, playerId]
      );
    }

    // Insert game categories with board positions
    for (let i = 0; i < categoryIds.length; i++) {
      await pool.execute(
        'INSERT INTO game_categories (game_id, category_id, board_position) VALUES (?, ?, ?)',
        [gameId, categoryIds[i], i]
      );
    }

    res.status(201).json({ id: gameId });
  } catch (err) { next(err); }
};

exports.recordResult = async (req, res, next) => {
  try {
    const { id: gameId } = req.params;
    const { clueId, playerId, isCorrect, pointsAwarded, isDailyDouble, wager } = req.body;

    if (!clueId || !playerId) return res.status(400).json({ error: 'clueId and playerId required' });

    await pool.execute(
      `INSERT INTO game_results (game_id, clue_id, player_id, is_correct, points_awarded, is_daily_double, wager)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [gameId, clueId, playerId, isCorrect ? 1 : 0, pointsAwarded, isDailyDouble ? 1 : 0, wager || null]
    );

    // Update player's running score
    await pool.execute(
      'UPDATE game_players SET final_score = final_score + ? WHERE game_id = ? AND player_id = ?',
      [pointsAwarded, gameId, playerId]
    );

    res.json({ success: true });
  } catch (err) { next(err); }
};

exports.endGame = async (req, res, next) => {
  try {
    const { id: gameId } = req.params;
    const { finalScores } = req.body || {};

    // Apply final scores (includes Final Jeopardy wagers)
    if (finalScores?.length) {
      for (const { playerId, score } of finalScores) {
        await pool.execute(
          'UPDATE game_players SET final_score = ? WHERE game_id = ? AND player_id = ?',
          [score, gameId, playerId]
        );
      }
    }

    await pool.execute('UPDATE games SET ended_at = NOW() WHERE id = ?', [gameId]);

    // Mark winner(s) — highest score
    const [players] = await pool.execute(
      'SELECT * FROM game_players WHERE game_id = ? ORDER BY final_score DESC',
      [gameId]
    );

    if (players.length) {
      const topScore = players[0].final_score;
      for (const p of players) {
        const isWinner = p.final_score === topScore ? 1 : 0;
        await pool.execute(
          'UPDATE game_players SET is_winner = ? WHERE id = ?',
          [isWinner, p.id]
        );
      }
    }

    res.json({ success: true });
  } catch (err) { next(err); }
};
