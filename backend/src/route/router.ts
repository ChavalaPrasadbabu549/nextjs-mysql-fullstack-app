import express from "express";
import adminRoute from "./admin";
import customerRoute from "./customer";
import uploadRoute from "./upload";

const router = express.Router();

router.use("/upload", uploadRoute);
router.use("/admin", adminRoute);
router.use("/customer", customerRoute);


export default router;
