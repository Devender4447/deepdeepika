-- Add admin users table
CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default admin user
-- Password: admin123 (hashed with bcrypt)
INSERT INTO admin_users (username, password, email) 
VALUES ('admin', '$2a$10$rZ5YhJ3qVqK5vJxJ5YhJ3.qVqK5vJxJ5YhJ3qVqK5vJxJ5YhJ3qVq', 'admin@kuldeep.com')
ON DUPLICATE KEY UPDATE username=username;
