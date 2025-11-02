import { Skill, ISkill } from '../../models/Skill';
import { Context } from './context';

const isAdmin = (context: Context) => {
  if (!context.user || context.user.role !== 'admin') {
    throw new Error('⛔ Accès réservé aux admins');
  }
};

export const skillResolvers = {
  Query: {
    skills: async () => Skill.find(),
  },
  Mutation: {
    createSkill: async (_parent: unknown, args: Partial<ISkill>, context: Context) => {
      isAdmin(context);
      return Skill.create(args);
    },
    updateSkill: async (_parent: unknown, { id, ...rest }: any, context: Context) => {
      isAdmin(context);
      return Skill.findByIdAndUpdate(id, rest, { new: true });
    },
    deleteSkill: async (_parent: unknown, { id }: { id: string }, context: Context) => {
      isAdmin(context);
      await Skill.findByIdAndDelete(id);
      return true;
    },
  },
};
