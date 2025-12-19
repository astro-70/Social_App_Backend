import mongoose from 'mongoose';

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log('MONGODB_URI not set, running in demo mode without database');
    return;
  }

  mongoose.set('strictQuery', true);

  try {
    await mongoose.connect(uri, {
      // Mongoose 8 uses modern defaults; options kept for clarity
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    console.log('Running in demo mode without database');
  }
}
