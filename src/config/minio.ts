import { Client } from 'minio';
import dotenv from 'dotenv';

dotenv.config();

const MINIO_ENDPOINT = process.env.MINIO_ENDPOINT;
const MINIO_PORT = Number(process.env.MINIO_API_PORT || 9000);
const MINIO_USE_SSL = false; // Docker internal network, pas de SSL
const MINIO_ACCESS_KEY = process.env.MINIO_ROOT_USER!;
const MINIO_SECRET_KEY = process.env.MINIO_ROOT_PASSWORD!;

if (!MINIO_ENDPOINT) throw new Error('❌ MINIO_ENDPOINT non défini dans .env');

export const minioClient = new Client({
  endPoint: MINIO_ENDPOINT,
  port: MINIO_PORT,
  useSSL: MINIO_USE_SSL,
  accessKey: MINIO_ACCESS_KEY,
  secretKey: MINIO_SECRET_KEY,
});

export const initMinio = async (bucketName: string): Promise<void> => {
  try {
    const exists = await minioClient.bucketExists(bucketName);
    if (!exists) {
      await minioClient.makeBucket(bucketName);
      console.log(`🪣 Bucket créé : ${bucketName}`);
    } else {
      console.log(`🪣 Bucket "${bucketName}" déjà existant`);
    }
  } catch (error) {
    console.error('❌ Erreur MinIO :', (error as Error).message);
  }
};
