const express = require('express');
const app = express();
const cors = require("cors");
const cookieParser = require('cookie-parser');
const path = require('path');

const postRoutes = require('./routes/postRoutes');
const authRoutes = require('./routes/authRoutes');
const viewRoutes = require('./routes/viewRoutes');

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors());

// Serve static files (like CSS, JS, Images) if we add any later
app.use(express.static(path.join(__dirname, '../public')));

// API Routes
app.use('/api/posts', postRoutes);
app.use('/api/auth', authRoutes);

// View Routes
app.use('/', viewRoutes);

module.exports = app;