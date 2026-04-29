const Post = require('../models/Post');

const createBlog = async (req, res) => {
    try {
        const { title, content } = req.body;
        
        if (!title || !content) {
            return res.status(400).json({ success: false, message: 'Please provide title and content' });
        }

        const post = await Post.create({
            title,
            content,
            author: req.user._id
        });

        res.status(201).json({ success: true, message: 'Blog created successfully', data: post });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
};

const getBlogs = async (req, res) => {
    try {
        const posts = await Post.find().populate('author', 'name email').sort('-createdAt');
        res.status(200).json({ success: true, message: 'List of all blogs', data: posts });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
};

const getBlogById = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id).populate('author', 'name email');
        if (!post) {
            return res.status(404).json({ success: false, message: 'Blog not found' });
        }
        res.status(200).json({ success: true, message: 'Blog details', data: post });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
};

const updateBlog = async (req, res) => {
    try {
        let post = await Post.findById(req.params.id);
        
        if (!post) {
            return res.status(404).json({ success: false, message: 'Blog not found' });
        }

        // Check if user is the author
        if (post.author.toString() !== req.user._id.toString()) {
            return res.status(401).json({ success: false, message: 'User not authorized to update this blog' });
        }

        post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
        
        res.status(200).json({ success: true, message: 'Blog updated successfully', data: post });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
};

const deleteBlog = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        
        if (!post) {
            return res.status(404).json({ success: false, message: 'Blog not found' });
        }

        // Check if user is the author
        if (post.author.toString() !== req.user._id.toString()) {
            return res.status(401).json({ success: false, message: 'User not authorized to delete this blog' });
        }

        await post.deleteOne();
        
        res.status(200).json({ success: true, message: 'Blog deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
};

const likeBlog = async (req, res) => {
    // Basic placeholder for the like functionality 
    res.status(200).json({ success: true, message: `Blog with ID: ${req.params.id} liked successfully` });
};

module.exports = {
    createBlog,
    getBlogs,
    getBlogById,
    updateBlog,
    deleteBlog,
    likeBlog
};