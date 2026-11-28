import app from './app.js';
import { connectDB } from './config/db.js';
import { initTranscodeWorker } from './services/transcode.worker.js';
import { seedDatabase } from './seed/seedData.js';
import { Course } from './models/Course.js';

const PORT = process.env.PORT || 5000;

async function bootstrap() {
  try {
    await connectDB();

    // Check if database needs seeding
    const coursesCount = await Course.countDocuments();
    if (coursesCount === 0) {
      console.log('⚡ Empty database detected. Auto-seeding initial batches and faculty...');
      await seedDatabase(false);
    }

    // Initialize BullMQ / Async transcode worker
    initTranscodeWorker();

    app.listen(PORT, () => {
      console.log(`🚀 Chitkara Wallah Server running on http://localhost:${PORT}`);
      console.log(`📡 Secure Video Streaming Engine & API online`);
    });
  } catch (error) {
    console.error('Fatal bootstrap error:', error);
    process.exit(1);
  }
}

bootstrap();
