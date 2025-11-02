import { Testimonial, ITestimonial } from '../../models/Testimonial';
import { Context } from './context';

const isAdmin = (context: Context) => {
  if (!context.user || context.user.role !== 'admin') {
    throw new Error('⛔ Accès réservé aux admins');
  }
};

export const testimonialResolvers = {
  Query: {
    testimonials: async () => Testimonial.find(),
  },
  Mutation: {
    createTestimonial: async (_parent: unknown, args: Partial<ITestimonial>, context: Context) => {
      isAdmin(context);
      return Testimonial.create(args);
    },
    updateTestimonial: async (_parent: unknown, { id, ...rest }: any, context: Context) => {
      isAdmin(context);
      return Testimonial.findByIdAndUpdate(id, rest, { new: true });
    },
    deleteTestimonial: async (_parent: unknown, { id }: { id: string }, context: Context) => {
      isAdmin(context);
      await Testimonial.findByIdAndDelete(id);
      return true;
    },
  },
};
