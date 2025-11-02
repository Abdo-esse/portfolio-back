import { Article, IArticle } from '../../models/Article';
import { Context } from './context';

const isAdmin = (context: Context) => {
  if (!context.user || context.user.role !== 'admin') {
    throw new Error('⛔ Accès réservé aux admins');
  }
};

export const articleResolvers = {
  Query: {
    articles: async () => Article.find(),
  },
  Mutation: {
    createArticle: async (_parent: unknown, args: Partial<IArticle>, context: Context) => {
      isAdmin(context);
      return Article.create(args);
    },
    updateArticle: async (_parent: unknown, { id, ...rest }: any, context: Context) => {
      isAdmin(context);
      return Article.findByIdAndUpdate(id, rest, { new: true });
    },
    deleteArticle: async (_parent: unknown, { id }: { id: string }, context: Context) => {
      isAdmin(context);
      await Article.findByIdAndDelete(id);
      return true;
    },
  },
};
