const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
    renderHome,
    renderLogin,
    renderRegister,
    renderDashboard,
    renderCreatePost,
    renderSinglePost
} = require('../controller/viewController');

router.get('/', renderHome);
router.get('/login', renderLogin);
router.get('/register', renderRegister);

// Protected routes
router.get('/dashboard', protect, renderDashboard);
router.get('/create-post', protect, renderCreatePost);

// View single post (could be public, but we might want to pass user info to nav if logged in)
// To do this properly without enforcing auth, we'll write an optional auth middleware
const optionalAuth = require('../middleware/optionalAuthMiddleware'); 
router.get('/post/:id', optionalAuth, renderSinglePost);

module.exports = router;
