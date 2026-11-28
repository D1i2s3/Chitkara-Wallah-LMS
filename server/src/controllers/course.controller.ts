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

// PUT /api/courses/:id - Update course
export const updateCourse = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const {
      title,
      subtitle,
      description,
      price,
      discountPrice,
      category,
      level,
      thumbnail,
      targetExam,
      status
    } = req.body;

    const course = await Course.findById(id);
    if (!course) {
      res.status(404).json({ success: false, message: 'Course not found' });
      return;
    }

    if (req.user?.role !== 'admin' && course.instructorId.toString() !== req.user?.userId) {
      res.status(403).json({ success: false, message: 'Forbidden: You are not authorized to edit this course' });
      return;
    }

    if (title) course.title = title;
    if (subtitle !== undefined) course.subtitle = subtitle;
    if (description !== undefined) course.description = description;
    if (price !== undefined) course.price = Number(price);
    if (discountPrice !== undefined) course.discountPrice = Number(discountPrice);
    if (category) course.category = category;
    if (level) course.level = level;
    if (thumbnail) course.thumbnail = thumbnail;
    if (targetExam !== undefined) course.targetExam = targetExam;
    if (status && ['draft', 'pending_review', 'published', 'rejected'].includes(status)) {
      course.status = status;
    }

    await course.save();

    res.json({
      success: true,
      message: 'Course updated successfully!',
      course
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to update course', error: error.message });
  }
};

// DELETE /api/courses/:id - Delete course
export const deleteCourse = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const course = await Course.findById(id);
    if (!course) {
      res.status(404).json({ success: false, message: 'Course not found' });
      return;
    }

    if (req.user?.role !== 'admin' && course.instructorId.toString() !== req.user?.userId) {
      res.status(403).json({ success: false, message: 'Forbidden: You are not authorized to delete this course' });
      return;
    }

    await Promise.all([
      Course.findByIdAndDelete(id),
      Section.deleteMany({ courseId: id }),
      Lesson.deleteMany({ courseId: id }),
      Enrollment.deleteMany({ courseId: id })
    ]);

    res.json({
      success: true,
      message: 'Course and related curriculum deleted successfully!'
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to delete course', error: error.message });
  }
};
