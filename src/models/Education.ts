import mongoose, { Document, Schema } from 'mongoose';

export interface IEducation extends Document {
  school: string;
  degree: string;
  fieldOfStudy?: string;
  startDate: Date;
  endDate?: Date;
}

const educationSchema = new Schema<IEducation>({
  school: { type: String, required: true },
  degree: { type: String, required: true },
  fieldOfStudy: { type: String },
  startDate: { type: Date, required: true },
  endDate: { type: Date },
});

export const Education = mongoose.model<IEducation>('Education', educationSchema);
