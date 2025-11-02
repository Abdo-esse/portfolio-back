import { User, IUser } from '../../models/User';
import { generateToken } from '../../utils/auth';
import { GraphQLResolveInfo } from 'graphql';

interface Context {
  user?: IUser | null;
}

interface LoginArgs {
  username: string;
  password: string;
}

interface AuthPayload {
  token: string;
  user: IUser;
}

export const authResolvers = {
  Query: {
    me: async (_parent: unknown, _args: unknown, context: Context, _info: GraphQLResolveInfo): Promise<IUser | null> => {
      return context.user || null;
    },
  },
  Mutation: {
    login: async (
      _parent: unknown,
      args: LoginArgs,
      _context: Context,
      _info: GraphQLResolveInfo
    ): Promise<AuthPayload> => {
      const { username, password } = args;

      const user = await User.findOne({ username });
      if (!user) throw new Error('Utilisateur non trouvé');

      const valid = await user.comparePassword(password);
      if (!valid) throw new Error('Mot de passe incorrect');

      const token = generateToken(user);

      return { token, user };
    },
  },
};
