import express from "express";
import {
    uploadPublicFile,
    uploadPrivateFile,
    getPrivateFileUrl,
} from "../controller/upload";
import { uploadPublic, uploadPrivate } from "../middleware/upload";
import { auth } from "../middleware/auth";

const router = express.Router();

router.post("/public", uploadPublic.single("file"), uploadPublicFile);
router.post("/private", auth, uploadPrivate.single("file"), uploadPrivateFile);
router.get("/private/:publicId", auth, getPrivateFileUrl);

export default router;
