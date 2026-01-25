import { Request, Response } from "express";
import cloudinary from "../config/cloudinary";

export const uploadPublicFile = async (req: Request, res: Response) => {
  // #swagger.tags = ['Upload']
  // #swagger.summary = 'Upload public file'
  // #swagger.consumes = ['multipart/form-data']
  /* #swagger.parameters['file'] = {
      in: 'formData',
      type: 'file',
      required: true,
      description: 'The file to upload'
  } */
  const file = req.file;

  if (!file)
    return res.status(400).json({ message: "File missing" });

  return res.status(200).json({
    success: true,
    url: file.path,
    public_id: file.filename,
  });
};

export const uploadPrivateFile = async (req: Request, res: Response) => {
  // #swagger.tags = ['Upload']
  // #swagger.summary = 'Upload private file'
  // #swagger.consumes = ['multipart/form-data']
  /* #swagger.parameters['file'] = {
      in: 'formData',
      type: 'file',
      required: true,
      description: 'The file to upload'
  } */
  const file = req.file;

  if (!file) {
    return res.status(400).json({ message: "File missing" });
  }

  return res.status(200).json({
    success: true,
    public_id: file.filename,
  });
};

export const getPrivateFileUrl = async (req: Request, res: Response) => {
  // #swagger.tags = ['Upload']
  // #swagger.summary = 'Generate PRIVATE signed URL'
  /* #swagger.parameters['publicId'] = {
      in: 'path',
      description: 'Public ID of the file',
      required: true,
      type: 'string'
  } */
  const { publicId } = req.params;

  const signedUrl = cloudinary.url(publicId as string, {
    type: "authenticated",
    secure: true,
    expires_at: Math.floor(Date.now() / 1000) + 60 * 5,
  });


  return res.status(200).json({
    success: true,
    url: signedUrl,
  });
};
