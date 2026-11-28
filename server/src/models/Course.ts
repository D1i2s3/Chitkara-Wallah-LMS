import mongoose, { Document, Schema, Types } from 'mongoose';

export type CourseStatus = 'draft' | 'pending_review' | 'published' | 'rejected';
export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Class 11' | 'Class 12' | 'Dropper';

export interface ICourse extends Document {
  instructorId: Types.ObjectId;
  title: string;
  slug: string;
  subtitle: string;
  description: string;
  thumbnail: string;
  price: number;
  discountPrice: number;
  category: string;
  level: CourseLevel;
  targetExam?: string;
  status: CourseStatus;
  avgRating: number;
  reviewCount: number;
  enrollCount: number;
  features: string[];
  learningOutcomes: string[];
  requirements: string[];
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema = new Schema<ICourse>(
  {
    instructorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    subtitle: { type: String, default: '' },
    description: { type: String, default: '' },
    thumbnail: { type: String, default: '' },
    price: { type: Number, required: true, default: 0 },
    discountPrice: { type: Number, default: 0 },
    category: { type: String, required: true, index: true },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'Class 11', 'Class 12', 'Dropper'],
      default: 'Beginner'
    },
    targetExam: { type: String, default: '' },
    status: {
      type: String,
      enum: ['draft', 'pending_review', 'published', 'rejected'],
      default: 'draft',
      index: true
    },
    avgRating: { type: Number, default: 4.8 },
    reviewCount: { type: Number, default: 0 },
    enrollCount: { type: Number, default: 0 },
    features: [{ type: String }],
    learningOutcomes: [{ type: String }],
    requirements: [{ type: String }]
  },
  { timestamps: true }
);

export const Course = mongoose.model<ICourse>('Course', CourseSchema);
