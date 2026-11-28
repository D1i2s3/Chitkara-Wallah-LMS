import PDFDocument from 'pdfkit';
import { IEnrollment } from '../models/Enrollment.js';
import { IUser } from '../models/User.js';
import { ICourse } from '../models/Course.js';

export class CertificateService {
  /**
   * Streams a landscape PDF Certificate of Achievement directly to an Express response or write stream.
   */
  public static generateCertificate(
    user: IUser,
    course: ICourse,
    enrollment: IEnrollment,
    res: any
  ): void {
    const doc = new PDFDocument({
      layout: 'landscape',
      size: 'A4',
      margin: 40
    });

    doc.pipe(res);

    const width = doc.page.width;
    const height = doc.page.height;

    // Background and double border
    doc.rect(20, 20, width - 40, height - 40)
      .lineWidth(3)
      .strokeColor('#5A4BDA')
      .stroke();

    doc.rect(26, 26, width - 52, height - 52)
      .lineWidth(1)
      .strokeColor('#F59E0B')
      .stroke();

    // Corner decorative accents
    const cornerSize = 25;
    // Top-left
    doc.polygon([26, 26], [26 + cornerSize, 26], [26, 26 + cornerSize]).fillColor('#5A4BDA').fill();
    // Top-right
    doc.polygon([width - 26, 26], [width - 26 - cornerSize, 26], [width - 26, 26 + cornerSize]).fillColor('#5A4BDA').fill();
    // Bottom-left
    doc.polygon([26, height - 26], [26 + cornerSize, height - 26], [26, height - 26 - cornerSize]).fillColor('#5A4BDA').fill();
    // Bottom-right
    doc.polygon([width - 26, height - 26], [width - 26 - cornerSize, height - 26], [width - 26, height - 26 - cornerSize]).fillColor('#5A4BDA').fill();

    // Chitkara Wallah Header
    doc.font('Helvetica-Bold')
      .fontSize(28)
      .fillColor('#1E293B')
      .text('CHITKARA WALLAH', 0, 70, { align: 'center' });

    doc.font('Helvetica')
      .fontSize(12)
      .fillColor('#F59E0B')
      .text("BHARAT'S TRUSTED & AFFORDABLE LEARNING PLATFORM", 0, 105, { align: 'center', characterSpacing: 2 });

    // Certificate Title
    doc.font('Helvetica-Bold')
      .fontSize(22)
      .fillColor('#5A4BDA')
      .text('CERTIFICATE OF ACHIEVEMENT', 0, 145, { align: 'center' });

    // Body Text
    doc.font('Helvetica')
      .fontSize(14)
      .fillColor('#64748B')
      .text('This is proudly presented to', 0, 190, { align: 'center' });

    // Student Name
    doc.font('Helvetica-Bold')
      .fontSize(30)
      .fillColor('#0F172A')
      .text(user.name.toUpperCase(), 0, 220, { align: 'center' });

    // Underline for name
    const nameWidth = doc.widthOfString(user.name.toUpperCase());
    const startX = (width - nameWidth) / 2;
    doc.moveTo(startX - 20, 260)
      .lineTo(startX + nameWidth + 20, 260)
      .strokeColor('#E2E8F0')
      .lineWidth(1.5)
      .stroke();

    // Completion statement
    doc.font('Helvetica')
      .fontSize(13)
      .fillColor('#475569')
      .text('for outstanding performance and successful completion of the comprehensive curriculum in', 0, 280, { align: 'center' });

    // Course Title
    doc.font('Helvetica-Bold')
      .fontSize(20)
      .fillColor('#5A4BDA')
      .text(course.title, 0, 310, { align: 'center' });

    // Gold Seal in center bottom
    doc.circle(width / 2, 400, 30)
      .fillColor('#FEF3C7')
      .fill()
      .strokeColor('#F59E0B')
      .lineWidth(2)
      .stroke();

    doc.font('Helvetica-Bold')
      .fontSize(10)
      .fillColor('#B45309')
      .text('VERIFIED', width / 2 - 25, 395, { align: 'center', width: 50 });

    // Issue Date and Certificate ID
    const completedDate = enrollment.completedAt ? new Date(enrollment.completedAt).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }) : new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

    doc.font('Helvetica')
      .fontSize(10)
      .fillColor('#64748B')
      .text(`Issued On: ${completedDate}`, 80, 480)
      .text(`Certificate ID: ${enrollment.certificateId || 'CW-VERIFIED-2026'}`, 80, 495);

    // Signatures
    // Left: Faculty
    doc.moveTo(100, 440).lineTo(250, 440).strokeColor('#94A3B8').lineWidth(1).stroke();
    doc.font('Helvetica-Bold').fontSize(11).fillColor('#1E293B').text('Academic Dean', 100, 448);
    doc.font('Helvetica').fontSize(9).fillColor('#64748B').text('Chitkara Wallah Faculty Board', 100, 462);

    // Right: Founder
    doc.moveTo(width - 250, 440).lineTo(width - 100, 440).strokeColor('#94A3B8').lineWidth(1).stroke();
    doc.font('Helvetica-Bold').fontSize(11).fillColor('#1E293B').text('Alakh Pandey', width - 250, 448);
    doc.font('Helvetica').fontSize(9).fillColor('#64748B').text('Founder & CEO', width - 250, 462);

    doc.end();
  }
}
