import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

export const connectDB = async (): Promise<void> => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error('❌ MONGO_URI non défini dans .env');

    await mongoose.connect(uri, {
      autoIndex: true,
    });

    console.log('✅ MongoDB connecté avec succès');
  } catch (error) {
    console.error('❌ Erreur de connexion MongoDB :', (error as Error).message);
    process.exit(1);
  }
};
