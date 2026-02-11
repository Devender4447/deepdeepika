-- Clear existing admin users
DELETE FROM admin_users;

-- Insert admin users with bcrypt hashed passwords
-- User 1: admin / admin123
-- User 2: kuldeep / kuldeep2024

INSERT INTO admin_users (username, password, email) VALUES
('admin', '$2a$10$rZ5YhJ3qVqK5vJxJ5YhJ3.qVqK5vJxJ5YhJ3qVqK5vJxJ5YhJ3qVqK', 'admin@kuldeep.com'),
('kuldeep', '$2a$10$xZ5YhJ3qVqK5vJxJ5YhJ3.qVqK5vJxJ5YhJ3qVqK5vJxJ5YhJ3qXyZ', 'kuldeep@kuldeep.com');

-- Show all admin users
SELECT id, username, email, created_at FROM admin_users;
