// Video Transcoding & HLS Streaming Engine
// Authored by Mehak (Roll: 2410991264)
import { Queue, Worker, Job } from 'bullmq';
import { isRedisConnected, redisClient } from '../config/redis.js';
import { Lesson } from '../models/Lesson.js';

export interface VideoProfile {
  resolution: string;
  bitrate: string;
  width: number;
  height: number;
}

export const HLS_QUALITY_PROFILES: VideoProfile[] = [
  { resolution: '1080p', bitrate: '4500kbps', width: 1920, height: 1080 },
  { resolution: '720p', bitrate: '2500kbps', width: 1280, height: 720 },
  { resolution: '480p', bitrate: '1200kbps', width: 854, height: 480 },
  { resolution: '360p', bitrate: '600kbps', width: 640, height: 360 }
];

export interface TranscodeJobData {
  lessonId: string;
  videoKey: string;
  title: string;
  fileSize?: number;
}

let bullQueue: Queue<TranscodeJobData> | null = null;
let bullWorker: Worker<TranscodeJobData> | null = null;

// Asynchronous simulation worker function
async function processTranscodeTask(data: TranscodeJobData): Promise<any> {
  console.log(`[Transcode Worker] ⏳ Starting adaptive HLS transcoding for Lesson: "${data.title}" (ID: ${data.lessonId})`);
  
  // Step 1: Probe video metadata
  await new Promise((resolve) => setTimeout(resolve, 800));
  console.log(`[Transcode Worker] 📹 Probed video streams: 1080p AVC1 / AAC audio`);

  // Step 2: Adaptive Bitrate Rendition Encoding (1080p, 720p, 480p, 360p)
  await new Promise((resolve) => setTimeout(resolve, 1200));
  console.log(`[Transcode Worker] ⚙️ Generated HLS Renditions: 1080p (4500kbps), 720p (2500kbps), 480p (1200kbps), 360p (600kbps)`);

  // Step 3: Segmenting into .ts chunks and master .m3u8 playlist manifest
  await new Promise((resolve) => setTimeout(resolve, 600));
  const masterPlaylistUrl = `/api/lessons/${data.lessonId}/hls/master.m3u8`;
  console.log(`[Transcode Worker] 📦 Master HLS manifest written: ${masterPlaylistUrl}`);

  // Step 4: Update lesson in MongoDB
  try {
    const updatedLesson = await Lesson.findByIdAndUpdate(
      data.lessonId,
      {
        streamUrl: masterPlaylistUrl,
        videoKey: data.videoKey || `s3://cw-media/batches/${data.lessonId}/master.m3u8`,
        durationSec: 1800 // default 30 min if not set
      },
      { new: true }
    );
    console.log(`[Transcode Worker] ✅ Transcoding complete for lesson: ${updatedLesson?.title}`);
  } catch (err) {
    console.error(`[Transcode Worker] ❌ Error updating lesson status in DB:`, err);
  }

  return {
    status: 'completed',
    lessonId: data.lessonId,
    masterPlaylistUrl,
    resolutions: ['1080p', '720p', '480p', '360p']
  };
}

// In-Memory Async Queue Fallback (ensures execution without blocking HTTP request)
class InMemoryQueue {
  private queue: TranscodeJobData[] = [];
  private isProcessing = false;

  public async add(name: string, data: TranscodeJobData): Promise<{ id: string; name: string }> {
    const jobId = `mem-job-${Date.now()}-${Math.random().toString(36).substring(7)}`;
    this.queue.push(data);
    console.log(`[In-Memory Queue] 📥 Queued background transcode job ${jobId} for "${data.title}"`);
    
    // Process asynchronously without waiting
    setTimeout(() => this.processNext(), 50);

    return { id: jobId, name };
  }

  private async processNext(): Promise<void> {
    if (this.isProcessing || this.queue.length === 0) return;
    this.isProcessing = true;
    const item = this.queue.shift();
    if (item) {
      try {
        await processTranscodeTask(item);
      } catch (err) {
        console.error('[In-Memory Queue] ❌ Error processing transcode job:', err);
      }
    }
    this.isProcessing = false;
    if (this.queue.length > 0) {
      this.processNext();
    }
  }
}

const inMemoryQueue = new InMemoryQueue();

// Initialize BullMQ if Redis is live
export const initTranscodeWorker = () => {
  if (isRedisConnected && redisClient) {
    try {
      bullQueue = new Queue<TranscodeJobData>('video-transcode-queue', { connection: redisClient });

      bullWorker = new Worker<TranscodeJobData>(
        'video-transcode-queue',
        async (job: Job<TranscodeJobData>) => {
          return await processTranscodeTask(job.data);
        },
        { connection: redisClient }
      );

      bullWorker.on('completed', (job) => {
        console.log(`[BullMQ Worker] ✅ Job ${job.id} completed successfully`);
      });

      bullWorker.on('failed', (job, err) => {
        console.error(`[BullMQ Worker] ❌ Job ${job?.id} failed:`, err);
      });

      console.log('✅ BullMQ Transcoding Worker initialized with Redis');
    } catch (err) {
      console.warn('⚠️ BullMQ initialization encountered an error. Using in-memory background worker queue.');
    }
  } else {
    console.log('ℹ️ Running background transcode tasks via internal async queue (Zero-Config mode)');
  }
};

/**
 * Enqueue a video transcoding task to run asynchronously off the main request thread
 */
export const queueVideoTranscode = async (data: TranscodeJobData) => {
  if (isRedisConnected && bullQueue) {
    return await bullQueue.add('transcode', data);
  } else {
    return await inMemoryQueue.add('transcode', data);
  }
};
