// services/minioUpload.service.ts
import { minioClient } from "../config/minio.js";
import crypto from "crypto";

interface UploadParams {
  file: {
    originalname: string;
    mimetype: string;
    buffer: Buffer;
  };
  folder?: string;
}

interface UploadResult {
  fileName: string;
  fileType: string;
  fileUrl: string;
}

export const uploadToMinio = async ({
  file,
  folder = "",
}: UploadParams): Promise<UploadResult> => {
  const bucketName = "portfolio-media";
  const publicBaseUrl = "http://localhost:9000";

  if (!file ) {
    throw new Error("Paramètres manquants : file est requis");
  }
  // Construction du chemin dans le bucket
    let objectPath = 'uploads';
  if (folder) objectPath += `/${folder}`;

  const fileName = `${crypto.randomUUID()}-${file.originalname}`;
  const fullPath = `${objectPath}/${fileName}`;

  // Upload vers MinIO
    try {
        await minioClient.putObject(
            bucketName,
            fullPath,
            file.buffer,
            file.buffer.length,        // <-- taille du buffer
            { "Content-Type": file.mimetype } // <-- metaData
        );
    } catch (err) {
        throw new Error(`Erreur lors de l'upload vers MinIO: ${(err as Error).message}`);
    }

  // URL publique du fichier
  const fileUrl = `${publicBaseUrl}/${bucketName}/${fullPath}`;

  return {
    fileName,
    fileType: file.mimetype,
    fileUrl,
  };
};
