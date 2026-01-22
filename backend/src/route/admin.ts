import express from "express";
import {
    signUp,
    signIn,
    getAdminById,
    updateAdmin,
    deleteAdmin,
    changeStatus
} from "../controller/admin";
import { auth } from "../middleware/auth";

const router = express.Router();

router.post("/signup", signUp);
router.post("/signin", signIn);
router.get("/:id", auth, getAdminById);
router.put("/:id", auth, updateAdmin);
router.patch("/status/:id", auth, changeStatus);
router.delete("/:id", auth, deleteAdmin);


export default router;
