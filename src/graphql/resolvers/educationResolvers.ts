import { Education, IEducation } from '../../models/Education';
import { Context } from './context';

const isAdmin = (context: Context) => {
  if (!context.user || context.user.role !== 'admin') {
    throw new Error('⛔ Accès réservé aux admins');
  }
};

export const educationResolvers = {
  Query: {
    educations: async () => Education.find(),
  },
  Mutation: {
    createEducation: async (_parent: unknown, args: Partial<IEducation>, context: Context) => {
      isAdmin(context);
      return Education.create(args);
    },
    updateEducation: async (_parent: unknown, { id, ...rest }: any, context: Context) => {
      isAdmin(context);
      return Education.findByIdAndUpdate(id, rest, { new: true });
    },
    deleteEducation: async (_parent: unknown, { id }: { id: string }, context: Context) => {
      isAdmin(context);
      await Education.findByIdAndDelete(id);
      return true;
    },
  },
};
