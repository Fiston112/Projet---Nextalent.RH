import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import userRoutes from "./routes/users.js";
import jobRoutes from "./routes/jobs.js";
import appRoutes from "./routes/applications.js";

dotenv.config();
const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", appRoutes);

app.get("/", (req, res) => res.send("✅ API NextalentRH en ligne"));
app.listen(process.env.PORT, () =>
  console.log(`🚀 Serveur lancé sur http://localhost:${process.env.PORT}`)
);