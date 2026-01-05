import fs from "fs";
import path from "path";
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

export const uploadToLocal = async ({
  file,
  folder = "uploads",
}: UploadParams): Promise<UploadResult> => {
  const uploadsDir = path.join(process.cwd(), "public", folder);

  // Vérifie et crée le dossier si nécessaire
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  const fileName = `${crypto.randomUUID()}-${file.originalname}`;
  const fullPath = path.join(uploadsDir, fileName);

  // Écrit le fichier localement
  fs.writeFileSync(fullPath, file.buffer);

  // URL publique (ex: http://localhost:4000/uploads/avatar.jpg)
  const fileUrl = `http://localhost:4000/${folder}/${fileName}`;

  return {
    fileName,
    fileType: file.mimetype,
    fileUrl,
  };
};
