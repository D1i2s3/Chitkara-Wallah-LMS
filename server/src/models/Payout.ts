import mongoose, { Document, Schema, Types } from 'mongoose';

export type PayoutStatus = 'pending' | 'processed' | 'rejected';

export interface IPayout extends Document {
  instructorId: Types.ObjectId;
  grossSales: number;
  platformCut: number;
  payoutAmount: number;
  status: PayoutStatus;
  settledAt?: Date | null;
  paymentReference?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const PayoutSchema = new Schema<IPayout>(
  {
    instructorId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    grossSales: { type: Number, required: true },
    platformCut: { type: Number, required: true },
    payoutAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'processed', 'rejected'],
      default: 'pending',
      index: true
    },
    settledAt: { type: Date, default: null },
    paymentReference: { type: String, default: '' },
    notes: { type: String, default: '' }
  },
  { timestamps: true }
);

export const Payout = mongoose.model<IPayout>('Payout', PayoutSchema);
