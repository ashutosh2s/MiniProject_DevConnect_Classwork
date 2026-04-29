const Post = require('../models/Post');
const User = require('../models/User');

const renderHome = async (req, res) => {
    res.redirect('/dashboard');
};

const renderLogin = (req, res) => {
    if (req.cookies && req.cookies.jwt) {
        return res.redirect('/dashboard');
    }
    res.render('pages/login');
};

const renderRegister = (req, res) => {
    if (req.cookies && req.cookies.jwt) {
        return res.redirect('/dashboard');
    }
    res.render('pages/register');
};

const renderDashboard = async (req, res) => {
    try {
        const posts = await Post.find().populate('author', 'name email').sort('-createdAt');
        res.render('pages/dashboard', { user: req.user, posts });
    } catch (error) {
        res.status(500).send('Server Error');
    }
};

const renderCreatePost = (req, res) => {
    res.render('pages/createPost', { user: req.user });
};

const renderSinglePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id).populate('author', 'name email bio');
        if (!post) {
            return res.status(404).render('pages/404', { message: 'Post not found', user: req.user });
        }
        res.render('pages/post', { user: req.user || null, post });
    } catch (error) {
        res.status(500).send('Server Error');
    }
};

module.exports = {
    renderHome,
    renderLogin,
    renderRegister,
    renderDashboard,
    renderCreatePost,
    renderSinglePost
};
