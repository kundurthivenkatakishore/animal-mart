import express from "express";
import userController from "../controllers/userController.js";

const router = express.Router();

router.post("/users/send-otp", userController.sendOTP);
router.post("/users/verify-otp", userController.verifyOTP);
router.post("/users/register-user", userController.regesterUser);

export default router;
