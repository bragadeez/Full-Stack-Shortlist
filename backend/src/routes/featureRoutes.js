import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import checkRole from "../middlewares/checkRole.js";
import {
  createFeatureRequest,
  getMyRequests,
  getAllRequests,
} from "../controllers/featureController.js";

const router = express.Router();

router.post("/", authMiddleware, checkRole("USER"), createFeatureRequest);
router.get("/my-requests", authMiddleware, checkRole("USER"), getMyRequests);
router.get("/all-requests", authMiddleware, checkRole("ADMIN"), getAllRequests);

export default router;
