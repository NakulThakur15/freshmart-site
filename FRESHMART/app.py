from flask import Flask, render_template, request, redirect, url_for, session, flash, jsonify
import mysql.connector
from mysql.connector import Error
import hashlib
import functools
import os
import time
app = Flask(__name__)
app.secret_key = 'freshmart_secret_key_2024'
DB_CONFIG = {
    'host': 'localhost',
    'user': 'root',
    'password': '',
    'database': 'freshmart_db'
}
def get_db_connection():
    try:
        connection = mysql.connector.connect(**DB_CONFIG)
        return connection
    except Error as e:
        print(f"Database connection error: {e}")
        return None
def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()
def admin_required(f):
    @functools.wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            flash('Please login to access admin panel', 'danger')
            return redirect(url_for('login'))
        conn = get_db_connection()
        if conn:
            cursor = conn.cursor(dictionary=True)
            cursor.execute("SELECT is_admin FROM users WHERE id = %s", (session['user_id'],))
            user = cursor.fetchone()
            cursor.close()
            conn.close()
            if not user or not user['is_admin']:
                flash('Admin access required', 'danger')
                return redirect(url_for('login'))
        return f(*args, **kwargs)
    return decorated_function
@app.route('/')
def index():
    conn = get_db_connection()
    featured_products = []
    if conn:
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM products ORDER BY RAND() LIMIT 6")
        featured_products = cursor.fetchall()
        cursor.close()
        conn.close()
        current_time = int(time.time())
        return render_template('index.html', featured_products=featured_products, current_time=current_time)
@app.route('/products')
def products():
    category = request.args.get('category')
    search = request.args.get('search')
    conn = get_db_connection()
    if conn:
        cursor = conn.cursor(dictionary=True)
        query = "SELECT * FROM products WHERE 1=1"
        params = []
        if category:
            query += " AND category = %s"
            params.append(category)
        if search:
            query += " AND name LIKE %s"
            params.append(f'%{search}%')
        query += " ORDER BY name"
        cursor.execute(query, params)
        products = cursor.fetchall()
        cursor.close()
        conn.close()
        current_time = int(time.time())
        return render_template('products.html', products=products, selected_category=category, search_query=search or '', current_time=current_time)
    else:
        products = []
        current_time = int(time.time())
        return render_template('products.html', products=products, selected_category=category, search_query=search or '', current_time=current_time)
@app.route('/cart')
def cart():
    if 'cart' not in session:
        session['cart'] = {}
    cart_items = []
    conn = get_db_connection()
    if conn:
        cursor = conn.cursor(dictionary=True)
        for product_id, quantity in session['cart'].items():
            cursor.execute("SELECT * FROM products WHERE id = %s", (int(product_id),))
            product = cursor.fetchone()
            if product:
                product['quantity'] = quantity
                product['cart_id'] = product_id
                cart_items.append(product)
        cursor.close()
        conn.close()
    total = sum(item['price'] * item['quantity'] for item in cart_items)
    current_time = int(time.time())
    return render_template('cart.html', cart_items=cart_items, total=total, current_time=current_time)
@app.route('/api/cart-count')
def cart_count():
    try:
        cart_count = len(session.get('cart', {}))
        return jsonify({'count': cart_count})
    except Exception as e:
        print(f"Cart count error: {e}")
        return jsonify({'count': 0})
@app.route('/add_to_cart/<int:product_id>')
def add_to_cart(product_id):
    if 'cart' not in session:
        session['cart'] = {}
    product_id_str = str(product_id)
    if product_id_str in session['cart']:
        session['cart'][product_id_str] += 1
    else:
        session['cart'][product_id_str] = 1
    session.modified = True
    flash('Product added to cart!', 'success')
    return redirect(url_for('products'))
@app.route('/update_cart/<int:cart_id>')
def update_cart(cart_id):
    try:
        if 'cart' not in session:
            session['cart'] = {}
        cart_id_str = str(cart_id)
        action = request.args.get('action')
        if cart_id_str in session['cart']:
            if action == 'increase':
                session['cart'][cart_id_str] += 1
            elif action == 'decrease' and session['cart'][cart_id_str] > 1:
                session['cart'][cart_id_str] -= 1
            elif action == 'decrease' and session['cart'][cart_id_str] == 1:
                del session['cart'][cart_id_str]
        session.modified = True
        if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
            return jsonify({'success': True, 'cart_count': len(session.get('cart', {}))})
        return redirect(url_for('cart'))
    except Exception as e:
        print(f"Update cart error: {e}")
        return redirect(url_for('cart'))
@app.route('/remove_from_cart/<int:cart_id>')
def remove_from_cart(cart_id):
    try:
        if 'cart' not in session:
            session['cart'] = {}
        cart_id_str = str(cart_id)
        if cart_id_str in session['cart']:
            del session['cart'][cart_id_str]
        session.modified = True
        if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
            return jsonify({'success': True, 'cart_count': len(session.get('cart', {}))})
        flash('Item removed from cart!', 'info')
        return redirect(url_for('cart'))
    except Exception as e:
        print(f"Remove from cart error: {e}")
        return redirect(url_for('cart'))
@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email = request.form['email']
        password = request.form['password']
        hashed_password = hash_password(password)
        conn = get_db_connection()
        if conn:
            cursor = conn.cursor(dictionary=True)
            cursor.execute("SELECT * FROM users WHERE email = %s AND password = %s", (email, hashed_password))
            user = cursor.fetchone()
            cursor.close()
            conn.close()
            if user:
                session['user_id'] = user['id']
                session['user_name'] = user['name']
                session['is_admin'] = user.get('is_admin', False)
                flash('Login successful!', 'success')
                return redirect(url_for('index'))
            else:
                flash('Invalid email or password!', 'danger')
    return render_template('login.html')
@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        name = request.form['name']
        email = request.form['email']
        password = request.form['password']
        hashed_password = hash_password(password)
        conn = get_db_connection()
        if conn:
            cursor = conn.cursor()
            cursor.execute("SELECT id FROM users WHERE email = %s", (email,))
            existing = cursor.fetchone()
            if existing:
                flash('Email already registered!', 'danger')
            else:
                cursor.execute("INSERT INTO users (name, email, password) VALUES (%s, %s, %s)", 
                             (name, email, hashed_password))
                conn.commit()
                flash('Registration successful! Please login.', 'success')
                return redirect(url_for('login'))
            cursor.close()
            conn.close()
    return render_template('register.html')

@app.route('/checkout')
def checkout():
    if 'cart' not in session or not session['cart']:
        flash('Your cart is empty!', 'warning')
        return redirect(url_for('products'))
    cart_items = []
    conn = get_db_connection()
    if conn:
        cursor = conn.cursor(dictionary=True)
        for product_id, quantity in session['cart'].items():
            cursor.execute("SELECT * FROM products WHERE id = %s", (int(product_id),))
            product = cursor.fetchone()
            if product:
                product['quantity'] = quantity
                cart_items.append(product)
        cursor.close()
        conn.close()
    total = sum(item['price'] * item['quantity'] for item in cart_items)
    delivery_fee = 20
    grand_total = total + delivery_fee
    return render_template('checkout.html', cart_items=cart_items, total=total, delivery_fee=delivery_fee, grand_total=grand_total)
@app.route('/logout')
def logout():
    session.clear()
    flash('Logged out successfully!', 'info')
    return redirect(url_for('index'))
@app.route('/admin')
@admin_required
def admin_dashboard():
    conn = get_db_connection()
    products = []
    if conn:
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM products ORDER BY category, name")
        products = cursor.fetchall()
        cursor.close()
        conn.close()
    return render_template('admin/dashboard.html', products=products)
@app.route('/admin/add_product', methods=['GET', 'POST'])
@admin_required
def add_product():
    if request.method == 'POST':
        name = request.form['name']
        category = request.form['category']
        price = float(request.form['price'])
        image_url = request.form['image_url']
        conn = get_db_connection()
        if conn:
            cursor = conn.cursor()
            cursor.execute("INSERT INTO products (name, category, price, image_url) VALUES (%s, %s, %s, %s)", 
                         (name, category, price, image_url))
            conn.commit()
            cursor.close()
            conn.close()
            flash('Product added successfully!', 'success')
            return redirect(url_for('admin_dashboard'))
    return render_template('admin/add_product.html')
@app.route('/admin/delete_product/<int:product_id>')
@admin_required
def delete_product(product_id):
    conn = get_db_connection()
    if conn:
        cursor = conn.cursor()
        cursor.execute("DELETE FROM products WHERE id = %s", (product_id,))
        conn.commit()
        cursor.close()
        conn.close()
        flash('Product deleted successfully!', 'success')
    return redirect(url_for('admin_dashboard'))
if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)