import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongod: MongoMemoryServer | null = null;
let connectionPromise: Promise<typeof mongoose> | null = null;

export const connectDB = async (): Promise<void> => {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (connectionPromise) {
    await connectionPromise;
    return;
  }

  const uri = process.env.MONGO_URI;
  const isServerless = Boolean(process.env.VERCEL);

  if (uri && uri.trim() !== '') {
    try {
      console.log('Connecting to MongoDB Atlas Cloud Cluster...');
      connectionPromise = mongoose.connect(uri, {
        serverSelectionTimeoutMS: 10000,
        retryWrites: true,
        w: 'majority'
      });
      await connectionPromise;
      console.log('✅ MongoDB connected successfully to external instance');
      return;
    } catch (err) {
      connectionPromise = null;
      if (isServerless) {
        throw new Error('Failed to connect to MongoDB Atlas. Check MONGO_URI and Atlas Network Access (0.0.0.0/0).');
      }
      console.warn('⚠️ Could not connect to external MongoDB URI. Starting in-memory fallback instance...');
    }
  } else if (isServerless) {
    throw new Error('MONGO_URI environment variable is required when running on Vercel.');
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
