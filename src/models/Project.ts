import mongoose, { Document, Schema } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  imageUrl?: string;
  link?: string;
  createdAt: Date;
}

const projectSchema = new Schema<IProject>({
  title: { type: String, required: true },
  description: { type: String },
  imageUrl: { type: String },
  link: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export const Project = mongoose.model<IProject>('Project', projectSchema);
