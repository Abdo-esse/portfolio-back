import { Profile, IProfile } from '../../models/Profile';
import { Context } from './context';

const isAdmin = (context: Context) => {
  if (!context.user || context.user.role !== 'admin') {
    throw new Error('  Accès réservé aux admins');
  }
};

export const profileResolvers = {
  Query: {
    profiles: async () => Profile.find(),
  },
  Mutation: {
    createProfile: async (_parent: unknown, args: Partial<IProfile>, context: Context) => {
      isAdmin(context);
      return Profile.create(args);
    },
    updateProfile: async (_parent: unknown, { id, ...rest }: any, context: Context) => {
      isAdmin(context);
      return Profile.findByIdAndUpdate(id, rest, { new: true });
    },
    deleteProfile: async (_parent: unknown, { id }: { id: string }, context: Context) => {
      isAdmin(context);
      await Profile.findByIdAndDelete(id);
      return true;
    },
  },
};
