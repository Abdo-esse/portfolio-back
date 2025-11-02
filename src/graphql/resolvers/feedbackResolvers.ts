import { Feedback, IFeedback } from '../../models/Feedback';
import { Context } from './context';

const isAdmin = (context: Context) => {
  if (!context.user || context.user.role !== 'admin') {
    throw new Error('⛔ Accès réservé aux admins');
  }
};

export const feedbackResolvers = {
  Query: {
    feedbacks: async () => Feedback.find(),
  },
  Mutation: {
    createFeedback: async (_parent: unknown, args: Partial<IFeedback>, context: Context) => {
      return Feedback.create(args); // feedback public
    },
    updateFeedback: async (_parent: unknown, { id, ...rest }: any, context: Context) => {
      isAdmin(context);
      return Feedback.findByIdAndUpdate(id, rest, { new: true });
    },
    deleteFeedback: async (_parent: unknown, { id }: { id: string }, context: Context) => {
      isAdmin(context);
      await Feedback.findByIdAndDelete(id);
      return true;
    },
  },
};
