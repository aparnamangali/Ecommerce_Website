const express = require('express');
const session = require('express-session');

const app = express();

// Setup
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'secret',
    resave: false,
    saveUninitialized: true
}));

// 📦 Static product data (NO DATABASE)
const products = [
    { id: 1, name: "Phone", price: 15000 },
    { id: 2, name: "Laptop", price: 50000 },
    { id: 3, name: "Headphones", price: 2000 }
];

// 🏠 Home page
app.get('/', (req, res) => {
    res.render('home', { products });
});

// ➕ Add to cart
app.post('/add-to-cart', (req, res) => {
    const id = parseInt(req.body.id);
    const product = products.find(p => p.id === id);

    if (!req.session.cart) {
        req.session.cart = [];
    }

    req.session.cart.push(product);
    res.redirect('/cart');
});

// 🛒 Cart page
app.get('/cart', (req, res) => {
    const cart = req.session.cart || [];
    res.render('cart', { cart });
});

// 💳 Checkout
app.get('/checkout', (req, res) => {
    res.render('checkout');
});

// 📦 Place order
app.post('/place-order', (req, res) => {
    req.session.cart = [];
    res.send("Order placed successfully!");
});

// Start server
app.listen(3000, () => {
    console.log("Running on http://localhost:3000");
});