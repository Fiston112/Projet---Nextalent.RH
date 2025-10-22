import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// 📝 Postuler à une offre
export const postulerOffre = async (req, res) => {
  const { offreId, message } = req.body;
  const etudiantId = req.user?.id;

  try {
    // Vérifie si l'offre existe
    const offre = await prisma.offre.findUnique({
      where: { id: Number(offreId) },
    });
    if (!offre) return res.status(404).json({ message: "Offre introuvable" });

    // Vérifie si l'utilisateur a déjà postulé
    const existing = await prisma.candidature.findFirst({
      where: { offreId: Number(offreId), etudiantId },
    });
    if (existing)
      return res
        .status(400)
        .json({ message: "Vous avez déjà postulé à cette offre." });

    // Créer la candidature
    const candidature = await prisma.candidature.create({
      data: {
        message,
        offreId: Number(offreId),
        etudiantId,
      },
    });

    res
      .status(201)
      .json({ message: "Candidature envoyée avec succès ✅", candidature });
  } catch (error) {
    console.error("❌ Erreur candidature :", error);
    res.status(500).json({ message: "Erreur lors de la candidature" });
  }
};

// 🔍 Récupérer les candidatures selon le rôle utilisateur
export const getCandidatures = async (req, res) => {
  const user = req.user;

  try {
    let candidatures = [];

    if (user.role === "ETUDIANT") {
      candidatures = await prisma.candidature.findMany({
        where: { etudiantId: user.id },
        include: { offre: true },
      });
    } else if (user.role === "RECRUTEUR") {
      candidatures = await prisma.candidature.findMany({
        where: { offre: { createurId: user.id } }, // ✅ ici
        include: { offre: true, etudiant: true },
      });
    } else {
      return res.status(403).json({ message: "Rôle non autorisé" });
    }

    res.json(candidatures);
  } catch (error) {
    console.error("❌ Erreur récupération candidatures :", error);
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération des candidatures" });
  }
};

// ✅ Mettre à jour le statut d'une candidature (recruteur uniquement)
export const updateStatutCandidature = async (req, res) => {
  const { id } = req.params; // ID de la candidature
  const { statut } = req.body;
  const recruteurId = req.user.id;

  try {
    // Vérifie si la candidature existe
    const candidature = await prisma.candidature.findUnique({
      where: { id: Number(id) },
      include: { offre: true },
    });

    if (!candidature) {
      return res.status(404).json({ message: "Candidature introuvable" });
    }

    // Vérifie que le recruteur est bien le créateur de l'offre
    if (candidature.offre.createurId !== recruteurId) {
      return res
        .status(403)
        .json({ message: "Accès non autorisé à cette candidature" });
    }

    // Met à jour le statut
    const updated = await prisma.candidature.update({
      where: { id: Number(id) },
      data: { statut },
    });

    res.json({
      message: `Statut mis à jour avec succès (${statut})`,
      candidature: updated,
    });
  } catch (error) {
    console.error("❌ Erreur mise à jour statut :", error);
    res
      .status(500)
      .json({ message: "Erreur lors de la mise à jour du statut" });
  }
};

// ✅ Obtenir les candidatures filtrées par statut
export const getCandidaturesByStatut = async (req, res) => {
  const { statut } = req.query;
  const user = req.user;

  try {
    let candidatures;

    if (user.role === "RECRUTEUR") {
      // Le recruteur voit les candidatures pour ses offres
      candidatures = await prisma.candidature.findMany({
        where: {
          offre: { createurId: user.id },
          ...(statut ? { statut } : {}), // filtre optionnel
        },
        include: {
          offre: true,
          etudiant: { select: { id: true, nom: true, email: true } },
        },
        orderBy: { datePostule: "desc" },
      });
    } else if (user.role === "ETUDIANT") {
      // L'étudiant voit ses propres candidatures
      candidatures = await prisma.candidature.findMany({
        where: {
          etudiantId: user.id,
          ...(statut ? { statut } : {}),
        },
        include: { offre: true },
        orderBy: { datePostule: "desc" },
      });
    } else {
      return res.status(403).json({ message: "Accès non autorisé" });
    }

    res.json(candidatures);
  } catch (error) {
    console.error("❌ Erreur récupération candidatures par statut :", error);
    res.status(500).json({ message: "Erreur lors de la récupération des candidatures" });
  }
};
