const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv'); // Added to read your .env file
const todoRoutes = require('./routes/todoRoutes');

dotenv.config(); // Load environment variables
const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// 🚀 FIX: This route stops the "Cannot GET /" error
app.get('/', (req, res) => {
    res.send("🚀 Server is running and waiting for requests!");
});

// ROUTES
app.use('/api/todos', todoRoutes);

// 🌍 CONNECTION: Uses .env for Atlas, or local as backup
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/final_todo_db";

mongoose.connect(MONGO_URI)
    .then(() => {
        // This will now show the actual DB name from Atlas
        console.log(`✅ CONNECTED TO DATABASE`);
        app.listen(5000, () => console.log(`🚀 Server on port 5000`));
    })
    .catch(err => console.log("❌ DB Error:", err));