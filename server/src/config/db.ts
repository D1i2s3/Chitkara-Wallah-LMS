import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongod: MongoMemoryServer | null = null;

export const connectDB = async (): Promise<void> => {
  const uri = process.env.MONGO_URI;

  if (uri && uri.trim() !== '') {
    try {
      console.log('Connecting to MongoDB Atlas Cloud Cluster...');
      await mongoose.connect(uri, { 
        serverSelectionTimeoutMS: 10000,
        retryWrites: true,
        w: 'majority'
      });
      console.log('✅ MongoDB connected successfully to external instance');
      return;
    } catch (err) {
      console.warn('⚠️ Could not connect to external MongoDB URI. Starting in-memory fallback instance...');
    }
  }

  try {
    mongod = await MongoMemoryServer.create({
      binary: {
        version: '4.4.18'
      },
      instance: {
        dbName: 'chitkara_wallah'
      }
    });
    const memoryUri = mongod.getUri();
    await mongoose.connect(memoryUri, { directConnection: true });
    console.log(`✅ In-Memory MongoDB (v4.4.18) initialized and connected at: ${memoryUri}`);
  } catch (error) {
    console.error('❌ Failed to initialize MongoDB connection:', error);
    process.exit(1);
  }
};

export const closeDB = async (): Promise<void> => {
  await mongoose.disconnect();
  if (mongod) {
    await mongod.stop();
  }
};
