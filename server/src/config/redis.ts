import { Queue, Worker, QueueEvents } from 'bullmq';
import IORedis from 'ioredis';

let isRedisConnected = false;
let redisClient: IORedis | null = null;

const configuredRedisUrl = process.env.REDIS_URL?.trim();
const isServerlessOrProd = Boolean(process.env.VERCEL) || process.env.NODE_ENV === 'production';
const redisUrl = configuredRedisUrl || (!isServerlessOrProd ? 'redis://127.0.0.1:6379' : '');

if (redisUrl) {
  try {
    redisClient = new IORedis(redisUrl, {
      maxRetriesPerRequest: null,
      enableReadyCheck: false,
      retryStrategy: (times) => {
        if (times > 2) return null; // stop retrying after 2 attempts to enable memory fallback
        return 1000;
      }
    });

    redisClient.on('connect', () => {
      isRedisConnected = true;
      console.log('✅ Connected to Redis for BullMQ task queues');
    });

    redisClient.on('error', () => {
      isRedisConnected = false;
    });
  } catch {
    isRedisConnected = false;
  }
}

export { isRedisConnected, redisClient };
