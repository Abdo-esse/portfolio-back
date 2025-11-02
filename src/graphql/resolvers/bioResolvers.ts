import { Bio, IBio } from '../../models/Bio';
import { Context } from './context';

const isAdmin = (context: Context) => {
  if (!context.user || context.user.role !== 'admin') {
    throw new Error('⛔ Accès réservé aux admins');
  }
};

export const bioResolvers = {
  Query: {
    bios: async () => Bio.find(),
  },
  Mutation: {
    createBio: async (_parent: unknown, args: Partial<IBio>, context: Context) => {
      isAdmin(context);
      return Bio.create(args);
    },
    updateBio: async (_parent: unknown, { id, ...rest }: any, context: Context) => {
      isAdmin(context);
      return Bio.findByIdAndUpdate(id, rest, { new: true });
    },
    deleteBio: async (_parent: unknown, { id }: { id: string }, context: Context) => {
      isAdmin(context);
      await Bio.findByIdAndDelete(id);
      return true;
    },
  },
};
