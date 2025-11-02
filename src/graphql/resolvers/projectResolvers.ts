import { Project, IProject } from '../../models/Project';
import { Context } from './context';

const isAdmin = (context: Context) => {
  if (!context.user || context.user.role !== 'admin') {
    throw new Error('⛔ Accès réservé aux admins');
  }
};

export const projectResolvers = {
  Query: {
    projects: async () => Project.find(),
  },
  Mutation: {
    createProject: async (_parent: unknown, args: Partial<IProject>, context: Context) => {
      isAdmin(context);
      return Project.create(args);
    },
    updateProject: async (_parent: unknown, { id, ...rest }: any, context: Context) => {
      isAdmin(context);
      return Project.findByIdAndUpdate(id, rest, { new: true });
    },
    deleteProject: async (_parent: unknown, { id }: { id: string }, context: Context) => {
      isAdmin(context);
      await Project.findByIdAndDelete(id);
      return true;
    },
  },
};
