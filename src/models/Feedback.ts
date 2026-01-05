import mongoose, { Document, Schema } from 'mongoose';

export interface IFeedback extends Document {
  name: string;
  email?: string;
  message: string;
  starNumber?: number;
  createdAt: Date;
}

const feedbackSchema = new Schema<IFeedback>({
  name: { type: String, required: true },
  email: { type: String },
  message: { type: String, required: true },
  starNumber: { type: Number, min: 1, max: 5 },
  createdAt: { type: Date, default: Date.now },
});

export const Feedback = mongoose.model<IFeedback>('Feedback', feedbackSchema);
