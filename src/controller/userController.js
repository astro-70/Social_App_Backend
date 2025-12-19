import Post from '../Models/postModel.js';
import User from '../Models/userModel.js';
import mongoose from 'mongoose';

// Mock data for demo mode
const mockPosts = [
  {
    _id: '1',
    userId: '1',
    content: 'Just finished building an amazing React app! 🚀 #coding #react',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=400&fit=crop',
    likes: 45,
    comments: 12,
    shares: 5,
    createdAt: new Date('2024-01-15T10:30:00Z'),
    updatedAt: new Date('2024-01-15T10:30:00Z'),
  },
  {
    _id: '2',
    userId: '2',
    content: 'Beautiful sunset today! Nature never fails to amaze me 🌅',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop',
    likes: 128,
    comments: 23,
    shares: 15,
    createdAt: new Date('2024-01-15T18:45:00Z'),
    updatedAt: new Date('2024-01-15T18:45:00Z'),
  },
  {
    _id: '3',
    userId: '1',
    content: 'Working on a new project. Excited to share it soon! 💻',
    image: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=500&h=400&fit=crop',
    likes: 67,
    comments: 8,
    shares: 3,
    createdAt: new Date('2024-01-14T14:20:00Z'),
    updatedAt: new Date('2024-01-14T14:20:00Z'),
  },
];

// @desc    Get all posts
// @route   GET /api/v1/posts
// @access  Public
export const getAllPosts = async (req, res) => {
  try {
    // Check if DB is connected
    if (mongoose.connection.readyState === 1) {
      const posts = await Post.find().populate('userId', 'name username avatar').sort({ createdAt: -1 });
      const transformedPosts = posts.map(post => ({
        id: post._id,
        userId: post.userId._id,
        username: post.userId.username || post.userId.name, // fallback if no username
        userAvatar: post.userId.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default',
        content: post.content,
        image: post.image,
        likes: post.likes,
        comments: post.comments,
        shares: post.shares,
        timestamp: post.createdAt.toISOString()
      }));
      res.status(200).json({
        success: true,
        count: transformedPosts.length,
        data: {
          posts: transformedPosts,
        },
      });
    } else {
      // Demo mode - return mock data
      res.status(200).json({
        success: true,
        count: mockPosts.length,
        data: {
          posts: mockPosts.map(post => ({
            id: post._id,
            userId: post.userId,
            username: 'user' + post.userId,
            userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user' + post.userId,
            content: post.content,
            image: post.image,
            likes: post.likes,
            comments: post.comments,
            shares: post.shares,
            timestamp: post.createdAt.toISOString()
          })),
        },
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Get single post
// @route   GET /api/v1/posts/:id
// @access  Public
export const getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('userId', 'name username avatar');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    res.status(200).json({
      success: true,
      data: {
        post,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Create new post
// @route   POST /api/v1/posts
// @access  Private
export const createPost = async (req, res) => {
  try {
    const post = await Post.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: {
        post,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Update post
// @route   PUT /api/v1/posts/:id
// @access  Private
export const updatePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Post updated successfully',
      data: {
        post,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Delete post
// @route   DELETE /api/v1/posts/:id
// @access  Private
export const deletePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Post deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};