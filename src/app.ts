import express from 'express';
import { ApolloServer } from 'apollo-server-express';
import { typeDefs, resolvers } from './graphql/schema';
import { connectDB } from './config/db';
import { initMinio } from './config/minio';
import dotenv from 'dotenv';
import { getUserFromToken } from './utils/auth';

dotenv.config();

const app = express();


async function startServer() {
  try {
    // Connexion à MongoDB
    console.log('🔗 Connexion à MongoDB...');
    await connectDB();
    console.log('✅ Connexion à MongoDB réussie');

    // Initialiser MinIO (avec bucket par défaut)
    console.log('🪣 Initialisation de MinIO...');
    await initMinio('portfolio-media');
    console.log('✅ MinIO initialisé');

     // Initialisation Apollo Server
      const server = new ApolloServer({
      typeDefs,
      resolvers,
      context: async ({ req }) => ({
        user: await getUserFromToken(req),
      }),
    });

    console.log('🚀 Démarrage du serveur Apollo...');
    await server.start();
    console.log('✅ Serveur Apollo démarré');
    server.applyMiddleware({ app, path: '/graphql' });

    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => {
      console.log(`🚀 Serveur en cours sur http://localhost:${PORT}/graphql`);
    });
  } catch (error) {
    console.error('❌ Erreur au démarrage du serveur :', error);
    process.exit(1);
  }
}

startServer();
