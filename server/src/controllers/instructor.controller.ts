import { Request, Response } from 'express';
import { Types } from 'mongoose';
import { Course } from '../models/Course.js';
import { Section } from '../models/Section.js';
import { Lesson } from '../models/Lesson.js';
import { queueVideoTranscode } from '../services/transcode.worker.js';
import { PayoutService } from '../services/payout.service.js';

export const createCourse = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const {
      title,
      subtitle,
      description,
      category,
      level,
      price,
      discountPrice,
      thumbnail,
      features,
      learningOutcomes,
      targetExam
    } = req.body;

    if (!title || !category) {
      res.status(400).json({ success: false, message: 'Title and category are required' });
      return;
    }

    const baseSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

    const newCourse = new Course({
      instructorId: new Types.ObjectId(req.user.userId),
      title,
      slug,
      subtitle: subtitle || '',
      description: description || '',
      category,
      level: level || 'Beginner',
      price: Number(price) || 0,
      discountPrice: Number(discountPrice) || 0,
      thumbnail: thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
      features: Array.isArray(features) ? features : ['Interactive Live Classes', 'Daily DPPs', '24x7 Doubts Engine'],
      learningOutcomes: Array.isArray(learningOutcomes) ? learningOutcomes : [],
      targetExam: targetExam || '',
      status: 'published' // auto-publish or draft
    });

    await newCourse.save();

    // Create an initial welcome section and lesson
    const defaultSection = new Section({
      courseId: newCourse._id,
      title: 'Module 1: Orientation & Fundamentals',
      order: 0
    });
    await defaultSection.save();

    const defaultLesson = new Lesson({
      sectionId: defaultSection._id,
      courseId: newCourse._id,
      title: 'Welcome to Chitkara Wallah & Course Blueprint',
      type: 'video',
      durationSec: 600,
      order: 0,
      isPreview: true,
      content: 'Orientation lecture by Alakh Sir explaining study strategy and schedule.'
    });
    await defaultLesson.save();

    res.status(201).json({
      success: true,
      message: 'Batch created successfully!',
      course: newCourse
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to create course', error: error.message });
  }
};

export const getInstructorCourses = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const courses = await Course.find({ instructorId: new Types.ObjectId(req.user.userId) }).sort({ createdAt: -1 });

    res.json({
      success: true,
      courses
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to fetch courses', error: error.message });
  }
};

export const updateCurriculum = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const { courseId, sections } = req.body; // array of sections with lessons
    if (!courseId || !sections) {
      res.status(400).json({ success: false, message: 'Course ID and sections array are required' });
      return;
    }

    // Process drag-and-drop ordered sections and lessons
    for (let sIdx = 0; sIdx < sections.length; sIdx++) {
      const secData = sections[sIdx];
      let sectionDoc;

      if (secData._id && Types.ObjectId.isValid(secData._id)) {
        sectionDoc = await Section.findByIdAndUpdate(
          secData._id,
          { title: secData.title, order: sIdx },
          { new: true }
        );
      } else {
        sectionDoc = new Section({
          courseId: new Types.ObjectId(courseId),
          title: secData.title,
          order: sIdx
        });
        await sectionDoc.save();
      }

      if (secData.lessons && Array.isArray(secData.lessons)) {
        for (let lIdx = 0; lIdx < secData.lessons.length; lIdx++) {
          const lData = secData.lessons[lIdx];
          if (lData._id && Types.ObjectId.isValid(lData._id)) {
            await Lesson.findByIdAndUpdate(lData._id, {
              title: lData.title,
              type: lData.type || 'video',
              durationSec: lData.durationSec || 600,
              order: lIdx,
              isPreview: Boolean(lData.isPreview),
              content: lData.content || '',
              sectionId: sectionDoc?._id
            });
          } else {
            const newLesson = new Lesson({
              sectionId: sectionDoc?._id,
              courseId: new Types.ObjectId(courseId),
              title: lData.title,
              type: lData.type || 'video',
              durationSec: lData.durationSec || 600,
              order: lIdx,
              isPreview: Boolean(lData.isPreview),
              content: lData.content || ''
            });
            await newLesson.save();
          }
        }
      }
    }

    res.json({
      success: true,
      message: 'Curriculum updated successfully with new order indices!'
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to update curriculum', error: error.message });
  }
};

export const uploadVideoAndQueueTranscode = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const { lessonId, title, originalFileName } = req.body;
    if (!lessonId) {
      res.status(400).json({ success: false, message: 'Lesson ID is required' });
      return;
    }

    const videoKey = `s3://cw-media/batches/${lessonId}/${Date.now()}_${originalFileName || 'lecture.mp4'}`;

    // Enqueue the video transcoding task into BullMQ
    const jobResult = await queueVideoTranscode({
      lessonId,
      videoKey,
      title: title || 'CW Lecture Video'
    });

    res.status(202).json({
      success: true,
      message: 'Video upload received. Transcoding queued in background worker.',
      jobId: jobResult.id,
      videoKey
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Video upload processing error', error: error.message });
  }
};

export const getInstructorAnalytics = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const financials = await PayoutService.getInstructorFinancials(req.user.userId);

    res.json({
      success: true,
      analytics: financials
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to fetch analytics', error: error.message });
  }
};
