import { Request, Response } from 'express';
import { Lesson } from '../models/Lesson.js';
import { MediaSignerService } from '../services/signer.service.js';

export const getLessonStreamUrl = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required' });
      return;
    }

    const { id } = req.params;
    const lesson = await Lesson.findById(id);
    if (!lesson) {
      res.status(404).json({ success: false, message: 'Lesson not found' });
      return;
    }

    // Generate signed stream URL valid for 5 minutes
    const signedData = MediaSignerService.generateSignedStreamUrl(lesson._id.toString(), req.user.userId, 300);

    res.json({
      success: true,
      lessonId: lesson._id,
      title: lesson.title,
      streamUrl: signedData.streamUrl,
      expiresAt: signedData.expiresAt,
      token: signedData.token,
      durationSec: lesson.durationSec,
      watermarkText: `${req.user.name} (${req.user.email})`
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to generate stream URL', error: error.message });
  }
};

export const streamVideo = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { token, expires, uid } = req.query;

    if (!token || !expires || !uid) {
      res.status(401).json({
        success: false,
        message: 'Access Denied: Missing cryptographic stream verification token or expiration timestamp.'
      });
      return;
    }

    // Verify cryptographic signature and expiration
    const verification = MediaSignerService.verifyStreamToken(
      id,
      uid as string,
      token as string,
      parseInt(expires as string, 10)
    );

    if (!verification.valid) {
      res.status(401).json({
        success: false,
        message: verification.reason || 'Cryptographic media signature verification failed.'
      });
      return;
    }

    const lesson = await Lesson.findById(id);
    if (!lesson) {
      res.status(404).json({ success: false, message: 'Lesson not found' });
      return;
    }

    // Serve authentic educational streaming video source
    let streamSource = lesson.streamUrl;
    
    // Replace broken Google Cloud Storage sample URLs with verified educational streams
    if (!streamSource || streamSource.includes('commondatastorage.googleapis.com') || streamSource.includes('BigBuckBunny')) {
      if (lesson.title && lesson.title.includes('2.1')) {
        streamSource = 'https://upload.wikimedia.org/wikipedia/commons/c/c6/Lecture_6_Version_Control_%28git%29_%282020%29.webm';
      } else {
        // High-definition Computer Science & System Architecture lecture (MIT Missing Semester)
        streamSource = 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Lecture_2_-_Virtual_Machines_and_Containers_%282019%29.webm';
      }
    }

    // Set anti-download and caching headers
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    res.redirect(streamSource);
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Streaming error', error: error.message });
  }
};
