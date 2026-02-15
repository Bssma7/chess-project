-- Chess Platform - MySQL Database Schema
-- Run this script to create the database and all tables
-- Usage: mysql -u root -p < database/schema.sql
-- Or create database first, then: mysql -u root -p chess_platform < database/schema.sql

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS chess_platform
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE chess_platform;

-- ---------------------------------------------------------------------------
-- Users table
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  reset_password_token VARCHAR(255) DEFAULT NULL,
  reset_password_expires DATETIME DEFAULT NULL,
  gems INT DEFAULT 10,
  level INT DEFAULT 1,
  exp INT DEFAULT 0,
  wins INT DEFAULT 0,
  losses INT DEFAULT 0,
  draws INT DEFAULT 0,
  avatar VARCHAR(500) DEFAULT NULL,
  cover_image VARCHAR(500) DEFAULT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_wins (wins),
  INDEX idx_level (level),
  INDEX idx_exp (exp)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------------
-- Rooms table
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(10) NOT NULL UNIQUE,
  created_by INT NOT NULL,
  status ENUM('waiting', 'playing', 'finished') DEFAULT 'waiting',
  bet_amount INT DEFAULT 0,
  visibility ENUM('public', 'private') DEFAULT 'public',
  game_type ENUM('standard', 'blitz', 'rapid', 'bullet') DEFAULT 'standard',
  expires_at DATETIME DEFAULT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_code (code),
  INDEX idx_status (status),
  INDEX idx_visibility (visibility),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------------
-- Room participants (many-to-many: users in room)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS room_participants (
  id INT AUTO_INCREMENT PRIMARY KEY,
  room_id INT NOT NULL,
  user_id INT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_room_user (room_id, user_id),
  FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_room_id (room_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------------
-- Room active viewers (users currently viewing the room)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS room_active_viewers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  room_id INT NOT NULL,
  user_id INT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_room_viewer (room_id, user_id),
  FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_room_id (room_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------------
-- Games table
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS games (
  id INT AUTO_INCREMENT PRIMARY KEY,
  room_id INT NOT NULL,
  white_id INT NOT NULL,
  black_id INT DEFAULT NULL,
  fen VARCHAR(100) DEFAULT 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  status ENUM('waiting', 'active', 'paused', 'abandoned', 'checkmate', 'stalemate', 'draw', 'resignation') DEFAULT 'waiting',
  winner_id INT DEFAULT NULL,
  bet_amount INT DEFAULT 0,
  gems_distributed TINYINT(1) DEFAULT 0,
  white_seated TINYINT(1) DEFAULT 1,
  black_seated TINYINT(1) DEFAULT 0,
  white_last_seen DATETIME DEFAULT CURRENT_TIMESTAMP,
  black_last_seen DATETIME DEFAULT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE,
  FOREIGN KEY (white_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (black_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (winner_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_room_id (room_id),
  INDEX idx_status (status),
  INDEX idx_white_id (white_id),
  INDEX idx_black_id (black_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------------
-- Game viewers (users watching the game but not playing)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS game_viewers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  game_id INT NOT NULL,
  user_id INT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_game_viewer (game_id, user_id),
  FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_game_id (game_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------------
-- Chat messages table
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS chat_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  game_id INT NOT NULL,
  user_id INT NOT NULL,
  body VARCHAR(500) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_game_id (game_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------------
-- Moves table
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS moves (
  id INT AUTO_INCREMENT PRIMARY KEY,
  game_id INT NOT NULL,
  `from` VARCHAR(10) NOT NULL,
  `to` VARCHAR(10) NOT NULL,
  promotion VARCHAR(5) DEFAULT NULL,
  san VARCHAR(20) DEFAULT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
  INDEX idx_game_id (game_id)
) ENGINE=InnoDB;
