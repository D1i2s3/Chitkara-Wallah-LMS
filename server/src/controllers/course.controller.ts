// Course and batch catalog controller
// Authored by Dishant Soni (Roll: 2410990222)
import { Request, Response } from 'express';
import { Course } from '../models/Course.js';
import { Section } from '../models/Section.js';
import { Lesson } from '../models/Lesson.js';
import { Enrollment } from '../models/Enrollment.js';

export const getCourses = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, level, price, search, page = '1', limit = '12' } = req.query;

    const filter: any = { status: 'published' };

    if (category && category !== 'All') {
      filter.category = new RegExp(`^${category}$`, 'i');
    }

    if (level && level !== 'All') {
      filter.level = level;
    }

    if (price === 'free') {
      filter.price = 0;
    } else if (price === 'paid') {
      filter.price = { $gt: 0 };
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search as string, $options: 'i' } },
        { description: { $regex: search as string, $options: 'i' } },
        { subtitle: { $regex: search as string, $options: 'i' } }
      ];
    }

    const pageNum = parseInt(page as string, 10) || 1;
    const limitNum = parseInt(limit as string, 10) || 12;
    const skip = (pageNum - 1) * limitNum;

    const [courses, total] = await Promise.all([
      Course.find(filter)
        .populate('instructorId', 'name avatar')
        .sort({ enrollCount: -1, createdAt: -1 })
        .skip(skip)
        .limit(limitNum),
      Course.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data: courses,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to fetch batches', error: error.message });
  }
};

export const getCourseBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;

    const course = await Course.findOne({ slug }).populate('instructorId', 'name avatar');
    if (!course) {
      res.status(404).json({ success: false, message: 'Course batch not found' });
      return;
    }

    // Check if current user is enrolled
    let isEnrolled = false;
    if (req.user) {
      if (req.user.role === 'admin' || course.instructorId._id.toString() === req.user.userId) {
        isEnrolled = true;
      } else {
        const enrollment = await Enrollment.findOne({ courseId: course._id, userId: req.user.userId });
        if (enrollment) isEnrolled = true;
      }
    }

    // Fetch Sections and Lessons
    const sections = await Section.find({ courseId: course._id }).sort({ order: 1 });
    const sectionIds = sections.map((s) => s._id);

    const lessons = await Lesson.find({ sectionId: { $in: sectionIds } }).sort({ order: 1 });

    // Format syllabus and mask protected media if not enrolled
    const syllabus = sections.map((section) => {
      const sectionLessons = lessons
        .filter((l) => l.sectionId.toString() === section._id.toString())
        .map((lesson) => {
          const lObj = lesson.toObject();
          // Mask secret stream URLs and media keys for locked lessons if user is not enrolled
          if (!isEnrolled && !lObj.isPreview) {
            delete lObj.videoKey;
            delete lObj.streamUrl;
          }
          return lObj;
        });

      return {
        _id: section._id,
        title: section.title,
        order: section.order,
        lessons: sectionLessons
      };
    });

    res.json({
      success: true,
      course,
      isEnrolled,
      syllabus
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to fetch course details', error: error.message });
  }
};
