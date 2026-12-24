import mongoose from 'mongoose';

// Cache the connection across Vercel Serverless invocations.
let cached = globalThis.__donezoMongoose;
if (!cached) cached = globalThis.__donezoMongoose = { conn: null, promise: null };

export async function connectDB() {
  if (!process.env.MONGODB_URI) return null;
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGODB_URI, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 8000,
    }).then((m) => m);
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

export const dbStatus = () =>
  mongoose.connection.readyState === 1 ? 'connected' : 'not-configured';
