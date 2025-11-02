interface Context {
  user?: {
    id: string;
    username: string;
  } | null;
}

const requireAdmin = (resolver: any) => {
  return (parent: any, args: any, context: Context, info: any) => {
    if (!context.user) throw new Error('Non authentifié');
    return resolver(parent, args, context, info);
  };
};
