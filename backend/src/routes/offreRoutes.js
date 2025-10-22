// backend/src/routes/offreRoutes.js
import express from "express";
import {
  createOffre,
  getAllOffres,
  getOffreById,
  updateOffre,
  deleteOffre,
} from "../controllers/offreController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

/* ---------------------- ROUTES PUBLIQUES ---------------------- */
// Tout le monde (connecté ou non) peut voir les offres
router.get("/", getAllOffres);
router.get("/:id", getOffreById);

/* ---------------------- ROUTES PROTÉGÉES ---------------------- */
// Seuls les utilisateurs connectés peuvent créer, modifier ou supprimer
router.post("/", verifyToken, createOffre);
router.put("/:id", verifyToken, updateOffre);
router.delete("/:id", verifyToken, deleteOffre);
router.delete("/:id", verifyToken, deleteOffre);

export default router;
