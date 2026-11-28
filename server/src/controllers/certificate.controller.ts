import { Request, Response } from 'express';
import { Enrollment } from '../models/Enrollment.js';
import { User } from '../models/User.js';
import { Course } from '../models/Course.js';
import { CertificateService } from '../services/certificate.service.js';

export const getCertificate = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required' });
      return;
    }

    const { enrollmentId } = req.params;

    const enrollment = await Enrollment.findById(enrollmentId);
    if (!enrollment) {
      res.status(404).json({ success: false, message: 'Enrollment record not found' });
      return;
    }

    // Must be the owner student, instructor, or admin
    if (enrollment.userId.toString() !== req.user.userId && req.user.role !== 'admin') {
      res.status(403).json({ success: false, message: 'Access Denied: Not your certificate' });
      return;
    }

    if (!enrollment.certificateIssued && enrollment.progressPercent < 100) {
      res.status(400).json({
        success: false,
        message: 'Certificate is not unlocked yet. Please complete 100% of the course lectures and quizzes.'
      });
      return;
    }

    const [user, course] = await Promise.all([
      User.findById(enrollment.userId),
      Course.findById(enrollment.courseId)
    ]);

    if (!user || !course) {
      res.status(404).json({ success: false, message: 'User or Course details missing' });
      return;
    }

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `inline; filename="Chitkara_Wallah_${user.name.replace(/\s+/g, '_')}_Certificate.pdf"`);

    CertificateService.generateCertificate(user, course, enrollment, res);
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Certificate generation error', error: error.message });
  }
};
