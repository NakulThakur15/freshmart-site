from flask import Flask, render_template, request, redirect, url_for, session, flash, jsonify
import mysql.connector
from mysql.connector import Error
import hashlib
import functools
import os
import time
app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'freshmart_secret_key_2024')
DB_CONFIG = {
    'host': os.environ.get('DB_HOST', 'localhost'),
    'user': os.environ.get('DB_USER', 'root'),
    'password': os.environ.get('DB_PASSWORD', ''),
    'database': os.environ.get('DB_NAME', 'freshmart_db')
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
if __name__ == '__main__':
    app.run(debug=False, host='0.0.0.0', port=5000)