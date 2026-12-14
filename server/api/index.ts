import mongoose from 'mongoose';
import app from '../src/app.js';
import { connectDB } from '../src/config/db.js';
import { Course } from '../src/models/Course.js';
import { seedDatabase } from '../src/seed/seedData.js';

let isSeedChecked = false;

async function ensureReady() {
  if (mongoose.connection.readyState !== 1) {
    await connectDB();
  }

  if (!isSeedChecked) {
    const coursesCount = await Course.countDocuments();
    if (coursesCount === 0) {
      console.log('⚡ Empty database detected. Auto-seeding initial batches and faculty...');
      await seedDatabase(false);
    }
    isSeedChecked = true;
  }
}

export default async function handler(req: any, res: any) {
  try {
    await ensureReady();
    return app(req, res);
  } catch (error: any) {
    console.error('Vercel Serverless Handler Error:', error);
    return res.status(500).json({
      success: false,
      message: error?.message || 'Server initialization failed'
    });
  }
}
