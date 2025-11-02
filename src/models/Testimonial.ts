import mongoose, { Document, Schema } from 'mongoose';

export interface ITestimonial extends Document {
  author: string;
  content: string;
}

const testimonialSchema = new Schema<ITestimonial>({
  author: { type: String, required: true },
  content: { type: String, required: true },
});

export const Testimonial = mongoose.model<ITestimonial>('Testimonial', testimonialSchema);
