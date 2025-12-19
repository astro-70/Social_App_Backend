import User from '../Models/userModel.js';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';

// Mock users for demo mode
const mockUsers = [
  {
    _id: '1',
    name: 'John Doe',
    username: 'john_doe',
    email: 'john@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john&backgroundColor=b6e3f4',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: '2',
    name: 'Jane Smith',
    username: 'jane_smith',
    email: 'jane@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jane&backgroundColor=ffd5dc',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: '3',
    name: 'Alex Wilson',
    username: 'alex_wilson',
    email: 'alex@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex&backgroundColor=c7d2fe',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

// @desc    Register user
// @route   POST /api/v1/auth/signup
// @access  Public
export const signup = async (req, res) => {
  try {
    const { name, username, email, password, passwordConfirm, role } = req.body;

    // Check if passwords match
    if (password !== passwordConfirm) {
      return res.status(400).json({
        success: false,
        message: 'Passwords do not match',
      });
    }

    if (mongoose.connection.readyState === 1) {
      // DB connected
      const existingUser = await User.findOne({ $or: [{ email }, { username }] });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'User already exists with this email or username',
        });
      }

      const user = await User.create({
        name,
        username,
        email,
        password,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
        role: role || 'user',
      });

      const token = generateToken(user._id);

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        token,
        data: {
          user,
        },
      });
    } else {
      // Demo mode
      const existingUser = mockUsers.find(u => u.email === email || u.username === username);
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'User already exists with this email or username',
        });
      }

      const newUser = {
        _id: Date.now().toString(),
        name,
        username,
        email,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
        role: role || 'user',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockUsers.push(newUser);

      const token = generateToken(newUser._id);

      res.status(201).json({
        success: true,
        message: 'User registered successfully (demo mode)',
        token,
        data: {
          user: newUser,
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

// @desc    Login user
// @route   POST /api/v1/auth/login
// @access  Public
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if email and password are provided
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password',
      });
    }

    if (mongoose.connection.readyState === 1) {
      // DB connected
      const user = await User.findOne({ email }).select('+password');
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials',
        });
      }

      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials',
        });
      }

      const token = generateToken(user._id);

      res.status(200).json({
        success: true,
        message: 'Login successful',
        token,
        data: {
          user,
        },
      });
    } else {
      // Demo mode
      const user = mockUsers.find(u => u.email === email);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials',
        });
      }

      // In demo mode, no password check
      const token = generateToken(user._id);

      res.status(200).json({
        success: true,
        message: 'Login successful (demo mode)',
        token,
        data: {
          user,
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

// @desc    Get all users (public)
// @route   GET /api/v1/auth/users/public
// @access  Public
export const getAllUsersPublic = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const users = await User.find().select('name username avatar _id');
      const transformedUsers = users.map(user => ({
        id: user._id,
        username: user.username,
        name: user.name,
        avatar: user.avatar,
        coverImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=300&fit=crop', // default
        bio: 'Bio not set', // default
        followers: 0, // default
        following: 0, // default
      }));
      res.status(200).json({
        success: true,
        count: transformedUsers.length,
        data: {
          users: transformedUsers,
        },
      });
    } else {
      // Demo mode - return mock users
      const users = mockUsers.map(u => ({
        id: u._id,
        username: u.username || 'user' + u._id,
        name: u.name,
        avatar: u.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=user' + u._id,
        coverImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=300&fit=crop',
        bio: 'Bio not set',
        followers: 0,
        following: 0,
      }));
      res.status(200).json({
        success: true,
        count: users.length,
        data: {
          users,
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