# DropFlow Flask Frontend

Flask-ready frontend templates for the DropFlow dropshipping automation platform.

## Structure

```
dropflow-flask-frontend/
├── templates/               # Jinja2 HTML templates
│   ├── base.html           # Base template with common structure
│   ├── partials/
│   │   └── navbar.html     # Navigation bar partial
│   ├── index.html          # Landing page
│   ├── auth.html           # Login/signup page
│   ├── dashboard.html      # Business overview dashboard
│   ├── products.html       # Product management
│   ├── orders.html         # Order tracking
│   ├── import.html         # Product import
│   ├── scraper.html        # Product scraper
│   ├── settings.html       # Account settings
│   └── 404.html            # Not found page
├── static/
│   ├── css/
│   │   └── app.css         # Custom styles & CSS variables
│   ├── js/
│   │   └── app.js          # Theme toggle, tabs, dialogs
│   └── images/             # Static images (empty)
└── README.md
```

## Usage with Flask

```python
from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/auth')
def auth():
    return render_template('auth.html')

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/products')
def products():
    # Pass products from backend
    return render_template('products.html', products=products_list)

@app.route('/orders')
def orders():
    return render_template('orders.html', orders=orders_list)

@app.route('/import')
def import_page():
    return render_template('import.html')

@app.route('/scraper')
def scraper():
    return render_template('scraper.html')

@app.route('/settings')
def settings():
    return render_template('settings.html')

@app.errorhandler(404)
def not_found(e):
    return render_template('404.html'), 404
```

## Template Variables

### Global (set in templates or pass from Flask)

- `is_authenticated` - Show authenticated navbar (default: False)
- `current_path` - Current URL path for active nav highlighting
- `show_navbar` - Whether to show navbar (default: True)

### Page-specific

**products.html:**
- `products` - List of product dicts with: id, name, sku, source, price, cost, stock, status, image_url

**orders.html:**
- `orders` - List of order dicts with: id, date, customer, email, items, total, status, tracking

**import.html:**
- `recent_imports` - List of recent import dicts with: name, source, status, date

## Features

- **Dark/Light Mode** - Toggle with theme button, persists in localStorage
- **Responsive** - Mobile-friendly with collapsible navigation
- **Tailwind CSS** - Loaded via CDN with custom color theming
- **Lucide Icons** - SVG icons loaded via CDN
- **Interactive Tabs** - Settings page with JS-powered tab switching
- **Sample Data** - Templates include fallback sample data for demo

## Dependencies (CDN)

- Tailwind CSS (via cdn.tailwindcss.com)
- Lucide Icons (via unpkg.com)

No build step required - just serve with Flask!

## Customization

### Colors

Edit CSS variables in `static/css/app.css`:

```css
:root {
  --primary: 221.2 83.2% 45%;
  --secondary: 262.1 83.3% 50%;
  --success: 142.1 76.2% 36.3%;
  /* ... */
}
```

### Button Styles

Available button classes:
- `.btn` - Base button
- `.btn-hero` - Gradient primary action
- `.btn-default` - Solid primary
- `.btn-outline` - Bordered
- `.btn-ghost` - Transparent
- `.btn-destructive` - Red/danger
- `.btn-sm`, `.btn-lg`, `.btn-xl` - Sizes
- `.btn-icon` - Square icon button

## License

MIT
