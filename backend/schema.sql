CREATE TABLE homin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  avatar_url VARCHAR(255) NULL,
  description TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE homin_rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  created_by INT,
  status ENUM('lobby', 'active', 'finished') DEFAULT 'lobby',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES homin_users(id) ON DELETE SET NULL
);

CREATE TABLE homin_topics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  room_id INT,
  user_id INT,
  topic VARCHAR(255) NOT NULL,
  FOREIGN KEY (room_id) REFERENCES homin_rooms(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES homin_users(id) ON DELETE CASCADE
);

CREATE TABLE homin_questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  topic_id INT,
  content TEXT NOT NULL,
  status ENUM('active', 'resolved') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (topic_id) REFERENCES homin_topics(id) ON DELETE CASCADE
);

CREATE TABLE homin_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  question_id INT,
  user_id INT,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (question_id) REFERENCES homin_questions(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES homin_users(id) ON DELETE CASCADE
);

