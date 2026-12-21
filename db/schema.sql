CREATE DATABASE IF NOT EXISTS christmas_jeopardy;
USE christmas_jeopardy;

-- ── Players ──
CREATE TABLE IF NOT EXISTS players (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_player_name (name)
);

-- ── Categories ──
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_category_name (name)
);

-- ── Clues ──
CREATE TABLE IF NOT EXISTS clues (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  difficulty TINYINT NOT NULL COMMENT '1=$200, 2=$400, 3=$600, 4=$800, 5=$1000',
  clue_text TEXT NOT NULL,
  answer TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- ── Final Jeopardy Clues ──
CREATE TABLE IF NOT EXISTS final_jeopardy_clues (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_name VARCHAR(150) NOT NULL DEFAULT 'Christmas Around the World',
  clue_text TEXT NOT NULL,
  answer TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── Games ──
CREATE TABLE IF NOT EXISTS games (
  id INT AUTO_INCREMENT PRIMARY KEY,
  final_clue_id INT DEFAULT NULL,
  started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ended_at TIMESTAMP NULL,
  FOREIGN KEY (final_clue_id) REFERENCES final_jeopardy_clues(id) ON DELETE SET NULL
);

-- ── Game Players (teams/players in a game + final score) ──
CREATE TABLE IF NOT EXISTS game_players (
  id INT AUTO_INCREMENT PRIMARY KEY,
  game_id INT NOT NULL,
  player_id INT NOT NULL,
  final_score INT DEFAULT 0,
  is_winner TINYINT(1) DEFAULT 0,
  FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
  FOREIGN KEY (player_id) REFERENCES players(id) ON DELETE CASCADE,
  UNIQUE KEY uq_game_player (game_id, player_id)
);

-- ── Game Categories (which 5 were selected) ──
CREATE TABLE IF NOT EXISTS game_categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  game_id INT NOT NULL,
  category_id INT NOT NULL,
  board_position TINYINT NOT NULL COMMENT 'Column position 0-4 on the board',
  FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
  UNIQUE KEY uq_game_cat_pos (game_id, board_position)
);

-- ── Game Results (per-clue answers) ──
CREATE TABLE IF NOT EXISTS game_results (
  id INT AUTO_INCREMENT PRIMARY KEY,
  game_id INT NOT NULL,
  clue_id INT NOT NULL,
  player_id INT NOT NULL,
  is_correct TINYINT(1) NOT NULL,
  points_awarded INT NOT NULL COMMENT 'Positive if correct, negative if wrong',
  is_daily_double TINYINT(1) DEFAULT 0,
  wager INT DEFAULT NULL,
  answered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
  FOREIGN KEY (clue_id) REFERENCES clues(id) ON DELETE CASCADE,
  FOREIGN KEY (player_id) REFERENCES players(id) ON DELETE CASCADE
);
