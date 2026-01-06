const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// 1. Import Routes
const menuRoutes = require('./routes/menuRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

// 2. Middleware
// This allows the server to parse JSON data from requests
app.use(express.json());
// This allows your React frontend (port 3000) to talk to this backend (port 5000)
app.use(cors());

// 3. Database Connection
// It uses the MONGO_URI from your .env file
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ Canteen Database Connected Successfully!"))
    .catch(err => console.error("❌ Database Connection Error:", err));

// 4. API Routes
// All menu related actions (add, get all) will start with /api/menu
app.use('/api/menu', menuRoutes);

// All order related actions (place, update status) will start with /api/orders
app.use('/api/orders', orderRoutes);

// 5. Base Test Route
app.get('/', (req, res) => {
    res.send("🚀 Canteen Backend is running perfectly!");
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));