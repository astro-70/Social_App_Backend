import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  content: {
    type: String,
    required: [true, 'Please enter post content'],
    trim: true,
    maxLength: [500, 'Content cannot exceed 500 characters'],
  },
  image: {
    type: String, // URL to image
    trim: true,
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
  comments: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment',
  }],
  shares: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

// Index for better query performance
postSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.model('Post', postSchema);