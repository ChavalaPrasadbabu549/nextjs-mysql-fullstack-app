import express from "express";
import { sendOtp, verifyOtp, deletecustomer, getallcustomers, getcutomerById, signUp } from "../controller/customer";
import { uploadPrivate } from "../middleware/upload";
import { auth } from "../middleware/auth";

const router = express.Router();

router.post("/signup", uploadPrivate.single("image"), signUp);
router.post("/sendotp", sendOtp);
router.post("/verifyotp", verifyOtp);
router.get("/getall", auth, getallcustomers);
router.get("/get/:id", auth, getcutomerById);
router.delete("/delete/:id", auth, deletecustomer);

export default router;
