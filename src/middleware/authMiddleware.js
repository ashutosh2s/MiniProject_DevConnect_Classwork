const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;

    if (req.cookies && req.cookies.jwt) {
        token = req.cookies.jwt;
    } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        if (req.originalUrl.startsWith('/api')) {
            return res.status(401).json({ success: false, message: 'Not authorized, no token' });
        } else {
            return res.redirect('/login');
        }
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select('-password');
        next();
    } catch (error) {
        if (req.originalUrl.startsWith('/api')) {
            return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
        } else {
            return res.redirect('/login');
        }
    }
};

module.exports = { protect };
