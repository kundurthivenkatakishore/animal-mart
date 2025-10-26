import express from "express";
const router = express.Router();

import userRoutes from "./userRoutes.js";

router.use("/v1", userRoutes);

export default router;
