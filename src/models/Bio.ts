import mongoose, { Document, Schema } from 'mongoose';

export interface IBio extends Document {
  content: string;
}

const bioSchema = new Schema<IBio>({
  content: { type: String, required: true },
});

export const Bio = mongoose.model<IBio>('Bio', bioSchema);
