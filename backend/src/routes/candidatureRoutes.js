import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import {
  postulerOffre,
  getCandidatures,
  updateStatutCandidature,
  getCandidaturesByStatut,
} from "../controllers/candidatureController.js";

const router = express.Router();

router.post("/", verifyToken, postulerOffre);
router.get("/", verifyToken, getCandidatures);
router.put("/:id/statut", verifyToken, updateStatutCandidature);
router.get("/filtrer", verifyToken, getCandidaturesByStatut);

export default router;
