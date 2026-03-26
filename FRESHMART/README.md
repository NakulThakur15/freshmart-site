# FRESHMART - Online Grocery Ordering System

A beginner-friendly, responsive full-stack web application for online grocery ordering inspired by Instamart.

## 🚀 Features

### Customer Features
- **Browse Products**: View products by categories (Vegetables, Fruits, Snacks, Dairy)
- **Search Products**: Search for specific products
- **Shopping Cart**: Add, update, and remove items from cart
- **User Authentication**: Register and login functionality
- **Order Placement**: Simple checkout process
- **Responsive Design**: Works perfectly on mobile and desktop

### Admin Features
- **Product Management**: Add, view, and delete products
- **Admin Dashboard**: Overview of products and categories
- **Simple Interface**: Easy-to-use admin panel

## 🛠️ Technology Stack

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Light theme with soft green accents, responsive design
- **JavaScript**: DOM manipulation and cart functionality
- **Font Awesome**: Icons for UI elements

### Backend
- **Python Flask**: Web framework
- **MySQL**: Database for storing data
- **Session Management**: User authentication and cart handling

## 📋 Requirements

- Python 3.7+
- MySQL Server
- Web browser (Chrome, Firefox, Safari, Edge)

## 🛠️ Installation and Setup

### 1. Clone/Download the Project
```bash
# If using git
git clone <repository-url>
cd FRESHMART

# Or download and extract the ZIP file
```

### 2. Set up the Database
1. Start your MySQL server
2. Create the database using the provided script:
   ```sql
   -- Open MySQL command line or phpMyAdmin
   -- Run the database/setup.sql file
   ```

### 3. Install Python Dependencies
```bash
pip install -r requirements.txt
```

### 4. Configure Database Connection
Edit `app.py` and update the database configuration:
```python
DB_CONFIG = {
    'host': 'localhost',
    'user': 'your_mysql_username',
    'password': 'your_mysql_password',
    'database': 'freshmart_db'
}
```

### 5. Run the Application
```bash
python app.py
```

The application will be available at: `http://localhost:5000`

## 📁 Project Structure

```
FRESHMART/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── README.md             # Project documentation
├── database/
│   └── setup.sql         # Database schema and sample data
├── static/
│   ├── css/
│   │   └── style.css     # Main stylesheet
│   ├── js/
│   │   └── script.js     # JavaScript functionality
│   └── images/           # Image assets
└── templates/
    ├── base.html         # Base template
    ├── index.html        # Home page
    ├── products.html     # Products page
    ├── cart.html         # Shopping cart
    ├── checkout.html     # Checkout page
    ├── login.html        # Login page
    ├── register.html     # Registration page
    └── admin/
        ├── dashboard.html    # Admin dashboard
        └── add_product.html  # Add product form
```

## 🎨 Design Features

- **Light Theme**: Clean white background with soft green accents (#4CAF50)
- **Responsive Design**: Mobile-first approach with breakpoints at 768px and 480px
- **Circular Logo**: Modern grocery basket icon
- **Card Layout**: Product cards with hover effects
- **Smooth Animations**: CSS transitions and JavaScript animations
- **Typography**: Clean, readable fonts with proper hierarchy

## 📱 Pages and Routes

### Customer Routes
- `/` - Home page with featured products
- `/products` - Browse all products with search and filters
- `/cart` - Shopping cart management
- `/checkout` - Order placement
- `/login` - User login
- `/register` - User registration
- `/logout` - User logout

### Admin Routes
- `/admin` - Admin dashboard
- `/admin/add_product` - Add new product
- `/admin/delete_product/<id>` - Delete product

## 🗄️ Database Schema

### Tables
1. **users**: User information and authentication
2. **products**: Product catalog
3. **cart**: Shopping cart items
4. **orders**: Order information

## 🚀 Usage Instructions

### For Customers
1. Register a new account or login with existing credentials
2. Browse products by category or search for specific items
3. Add products to cart
4. Review cart and update quantities
5. Proceed to checkout and provide delivery details
6. Place order successfully

### For Admins
1. Login with admin credentials
2. View product inventory and statistics
3. Add new products with details
4. Delete unwanted products
5. Monitor all products in one place

## 🎯 Key Features Implemented

### ✅ Core Features
- [x] User registration and login
- [x] Product browsing and categorization
- [x] Shopping cart functionality
- [x] Order placement
- [x] Admin panel for product management
- [x] Responsive design
- [x] Search functionality
- [x] Category filtering

### ✅ Design Features
- [x] Light theme with soft green accents
- [x] Circular logo design
- [x] Card-based product layout
- [x] Hover effects and animations
- [x] Mobile-responsive navigation
- [x] Clean, minimal design

### ✅ Technical Features
- [x] Session management
- [x] Form validation
- [x] Error handling
- [x] Flash messages
- [x] Database integration
- [x] Security (password hashing)

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure MySQL server is running
   - Check database credentials in `app.py`
   - Verify database `freshmart_db` exists

2. **Module Import Errors**
   - Install all required packages: `pip install -r requirements.txt`
   - Check Python version compatibility

3. **Port Already in Use**
   - Change port in `app.py`: `app.run(port=5001)`
   - Or stop other applications using port 5000

4. **Images Not Loading**
   - Check internet connection for placeholder images
   - Verify image URLs in database

## 🤝 Contributing

This project is designed to be beginner-friendly. Feel free to:
- Add new features
- Improve the design
- Fix bugs
- Add more products
- Enhance security

## 📄 License

This project is open-source and available under the MIT License.

## 📞 Support

For any questions or issues, please refer to the troubleshooting section or create an issue in the repository.

---

**FRESHMART** - Fresh Groceries, Delivered Fast! 🛒🥬🍎
