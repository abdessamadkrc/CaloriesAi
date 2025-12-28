-- Create database
CREATE DATABASE IF NOT EXISTS food_db;
USE food_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100)
);

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT UNIQUE,
    name VARCHAR(100),
    age INT,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Food analysis table
CREATE TABLE IF NOT EXISTS food_analysis (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT,
    food_name VARCHAR(255),
    calories INT,
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Indexes
CREATE INDEX idx_food_analysis_user ON food_analysis(user_id);
CREATE INDEX idx_profiles_user ON profiles(user_id);
