import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import offreRoutes from "./routes/offreRoutes.js";

// Charger les variables d'environement
dotenv.config();

// Initialisation de Express et Prisma
const app = express();
const prisma = new PrismaClient();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/offres", offreRoutes);

// Route de test
app.get("/", (req, res) => {
  res.json({ message: "Bienvenu sur l'API NextalentRH" });
});

// Exemple du test Prisma (Optionnel)
app.get("/testdb", async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    console.error("Erreur Prisma :", error);
    res.status(500).json({ error: "Erreur de connexion à la de données" });
  }
});

// Démarrage du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
