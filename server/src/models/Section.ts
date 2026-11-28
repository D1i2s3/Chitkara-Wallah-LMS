import mongoose, { Document, Schema, Types } from 'mongoose';

export interface ISection extends Document {
  courseId: Types.ObjectId;
  title: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const SectionSchema = new Schema<ISection>(
  {
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    title: { type: String, required: true, trim: true },
    order: { type: Number, required: true, default: 0 }
  },
  { timestamps: true }
);

export const Section = mongoose.model<ISection>('Section', SectionSchema);
