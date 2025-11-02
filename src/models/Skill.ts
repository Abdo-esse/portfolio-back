import mongoose, { Document, Schema } from 'mongoose';

export interface ISkill extends Document {
  name: string;
  level?: string;
}

const skillSchema = new Schema<ISkill>({
  name: { type: String, required: true },
  level: { type: String },
});

export const Skill = mongoose.model<ISkill>('Skill', skillSchema);
