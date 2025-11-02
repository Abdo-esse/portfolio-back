import { Experience, IExperience } from '../../models/Experience';
import { Context } from './context';

const isAdmin = (context: Context) => {
  if (!context.user || context.user.role !== 'admin') {
    throw new Error('⛔ Accès réservé aux admins');
  }
};

export const experienceResolvers = {
  Query: {
    experiences: async () => Experience.find(),
  },
  Mutation: {
    createExperience: async (_parent: unknown, args: Partial<IExperience>, context: Context) => {
      isAdmin(context);
      return Experience.create(args);
    },
    updateExperience: async (_parent: unknown, { id, ...rest }: any, context: Context) => {
      isAdmin(context);
      return Experience.findByIdAndUpdate(id, rest, { new: true });
    },
    deleteExperience: async (_parent: unknown, { id }: { id: string }, context: Context) => {
      isAdmin(context);
      await Experience.findByIdAndDelete(id);
      return true;
    },
  },
};
