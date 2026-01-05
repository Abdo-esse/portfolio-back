import express from 'express';
import { ApolloServer } from 'apollo-server-express';
import { typeDefs, resolvers } from './graphql/schema';
import { connectDB } from './config/db';
import dotenv from 'dotenv';
import { getUserFromToken } from './utils/auth';


dotenv.config();

const app = express();



async function startServer() {
  try {
    await connectDB();

      const server = new ApolloServer({
      typeDefs,
      resolvers,
      context: async ({ req }) => ({
        user: await getUserFromToken(req),
      }),
    });

    await server.start();
    server.applyMiddleware({ app, path: '/graphql' });

    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => {
      console.log(` Serveur en cours sur http://localhost:${PORT}/graphql`);
    });
  } catch (error) {
    console.error(' Erreur au démarrage du serveur :', error);
    process.exit(1);
  }
}

startServer();
