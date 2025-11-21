-- Create Database (Optional, user might already have one selected)
-- CREATE DATABASE IF NOT EXISTS product_feedback;
-- USE product_feedback;

-- Products Table
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Feedback Table
CREATE TABLE IF NOT EXISTS feedback (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    user_name VARCHAR(255) NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Seed Data for Products
INSERT INTO products (name, description, price, image_url) VALUES
('Wireless Headphones', 'High-quality noise-cancelling wireless headphones.', 199.99, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60'),
('Smart Watch', 'Feature-rich smartwatch with health tracking.', 149.50, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60'),
('Ergonomic Chair', 'Comfortable office chair for long working hours.', 250.00, 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500&auto=format&fit=crop&q=60'),
('Mechanical Keyboard', 'Tactile mechanical keyboard with RGB lighting.', 89.99, 'https://images.unsplash.com/photo-1587829741301-dc798b91add1?w=500&auto=format&fit=crop&q=60');

-- Seed Data for Feedback
INSERT INTO feedback (product_id, user_name, rating, comment) VALUES
(1, 'Alice', 5, 'Amazing sound quality!'),
(1, 'Bob', 4, 'Great, but a bit heavy.'),
(2, 'Charlie', 5, 'Love the battery life.'),
(3, 'David', 3, 'Good lumbar support, but armrests are stiff.');
