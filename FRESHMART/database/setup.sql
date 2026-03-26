-- FRESHMART Database Setup Script
-- Create database and tables for the online grocery ordering system

-- Create database
CREATE DATABASE IF NOT EXISTS freshmart_db;
USE freshmart_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    is_admin BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Cart table
CREATE TABLE IF NOT EXISTS cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_product (user_id, product_id)
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address TEXT NOT NULL,
    total_amount DECIMAL(10, 2),
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'Pending',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert sample products
INSERT INTO products (name, category, price, image_url) VALUES
-- Vegetables
('Tomatoes', 'Vegetables', 40.00, 'https://images.unsplash.com/photo-1546470427-e92b2c9c09d6?w=200&h=200&fit=crop'),
('Potatoes', 'Vegetables', 30.00, 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=200&h=200&fit=crop'),
('Onions', 'Vegetables', 35.00, 'https://images.unsplash.com/photo-1527838832700-5059252407fa?w=200&h=200&fit=crop'),
('Carrots', 'Vegetables', 45.00, 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=200&h=200&fit=crop'),
('Spinach', 'Vegetables', 25.00, 'https://images.unsplash.com/photo-1576024736979-3fe806b12e3a?w=200&h=200&fit=crop'),

-- Fruits
('Apples', 'Fruits', 120.00, 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200&h=200&fit=crop'),
('Bananas', 'Fruits', 40.00, 'https://images.unsplash.com/photo-1566393028639-d108a42c46a7?w=200&h=200&fit=crop'),
('Oranges', 'Fruits', 80.00, 'https://images.unsplash.com/photo-1547514701-42782101795e?w=200&h=200&fit=crop'),
('Grapes', 'Fruits', 150.00, 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=200&h=200&fit=crop'),
('Mangoes', 'Fruits', 200.00, 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=200&h=200&fit=crop'),

-- Snacks
('Chips', 'Snacks', 50.00, 'https://images.unsplash.com/photo-1566477306991-e36b46eeb5e4?w=200&h=200&fit=crop'),
('Biscuits', 'Snacks', 30.00, 'https://images.unsplash.com/photo-1499636136210-a6f4415b5a7c?w=200&h=200&fit=crop'),
('Namkeen', 'Snacks', 60.00, 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&h=200&fit=crop'),
('Popcorn', 'Snacks', 40.00, 'https://images.unsplash.com/photo-1587650967939-a8aea5b1d5f1?w=200&h=200&fit=crop'),
('Nuts Mix', 'Snacks', 180.00, 'https://images.unsplash.com/photo-1598496276925-6b9653b3b2d6?w=200&h=200&fit=crop'),

-- Dairy
('Milk', 'Dairy', 55.00, 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200&h=200&fit=crop'),
('Cheese', 'Dairy', 120.00, 'https://images.unsplash.com/photo-1486477320155-cb3c5ce5590c?w=200&h=200&fit=crop'),
('Butter', 'Dairy', 90.00, 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&h=200&fit=crop'),
('Yogurt', 'Dairy', 45.00, 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&h=200&fit=crop'),
('Paneer', 'Dairy', 140.00, 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&h=200&fit=crop');

-- Insert admin user (password: admin123)
INSERT INTO users (name, email, password, is_admin) VALUES 
('Admin', 'admin@freshmart.com', '0192023a7bbd73250516f069df18b500', TRUE);

-- Insert sample regular user (password: user123)
INSERT INTO users (name, email, password, is_admin) VALUES 
('Test User', 'user@freshmart.com', '8cb2237d0679ca88db6464eac60da96345513964', FALSE);
