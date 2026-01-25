import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary";


export const publicStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "public_uploads",
        resource_type: "auto",
        access_mode: "public",
        format: async (req: any, file: any) => "png",
        public_id: (req: any, file: any) => `public-${Date.now()}-${file.originalname.split('.')[0]}`,
    } as any,
});


export const privateStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "private_uploads",
        resource_type: "auto",
        access_mode: "authenticated",
        format: async (req: any, file: any) => "png",
        public_id: (req: any, file: any) => `private-${Date.now()}-${file.originalname.split('.')[0]}`,
    } as any,
});


export const uploadPublic = multer({ storage: publicStorage });
export const uploadPrivate = multer({ storage: privateStorage });