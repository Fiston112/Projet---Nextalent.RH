import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

/**
 * 🟢 Créer une nouvelle offre
 */
export const createOffre = async (req, res) => {
  const { titre, description, entreprise, lieu, type, dateDebut, dateFin } =
    req.body;

  try {
    const nouvelleOffre = await prisma.offre.create({
      data: {
        titre,
        description,
        entreprise,
        lieu,
        type,
        dateDebut: new Date(dateDebut),
        dateFin: new Date(dateFin),
        recruteur: {
          connect: { id: req.user.id }, // ✅ Le champ doit correspondre à ton modèle Prisma (probablement `recruteur` et pas `createur`)
        },
      },
    });

    res.status(201).json({
      message: "Offre créée avec succès ✅",
      offre: nouvelleOffre,
    });
  } catch (error) {
    console.error("❌ Erreur création offre :", error);
    res.status(500).json({ message: "Erreur lors de la création de l'offre" });
  }
};

/**
 * 🟠 Récupérer toutes les offres (avec recherche et filtrage)
 */
export const getAllOffres = async (req, res) => {
  const {
    search,
    type,
    lieu,
    entreprise,
    page = 1,
    limit = 10,
    sort = "recent",
  } = req.query;

  try {
    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    let orderBy = {};
    if (sort === "recent") orderBy = { createdAt: "desc" };
    else if (sort === "ancien") orderBy = { createdAt: "asc" };
    else if (sort === "entreprise") orderBy = { createdAt: "asc" };
    else orderBy = { createdAt: "desc" };

    const [offres, total] = await Promise.all([
      prisma.offre.findUnique({
        where: {
          AND: [
            search
              ? {
                  OR: [
                    { titre: { contains: search, mode: "insensitive" } },
                    { description: { contains: search, mode: "insensitive" } },
                  ],
                }
              : {},
            type ? { type: { equals: type, mode: "insensitive" } } : {},
            lieu ? { lieu: { contains: lieu, mode: "insensitive" } } : {},
            entreprise
              ? { entreprise: { contains: entreprise, mode: "insensitive" } }
              : {},
          ],
        },
        orderBy,
        skip,
        take,
      }),
      prisma.offre.count(), //nombre total d'offre
    ]);

    res.json({
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / limit),
        offres,
    });

  } catch (error) {
    console.error("❌ Erreur lors du filtrage des offres :", error);
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération des offres" });
  }
};

/**
 * 🔵 Récupérer une offre par son ID
 */
export const getOffreById = async (req, res) => {
  const { id } = req.params;

  try {
    const offre = await prisma.offre.findUnique({
      where: { id: Number(id) },
    });

    if (!offre) {
      return res.status(404).json({ message: "Offre introuvable ❌" });
    }

    res.json(offre);
  } catch (error) {
    console.error("❌ Erreur récupération offre :", error);
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération de l'offre" });
  }
};

/**
 * 🔴 Supprimer une offre (réservé au créateur)
 */
export const deleteOffre = async (req, res) => {
  const { id } = req.params;
  const userId = req.user?.id;

  try {
    const existingOffre = await prisma.offre.findUnique({
      where: { id: Number(id) },
    });
    if (!existingOffre) {
      return res.status(404).json({ message: "Offre introuvable" });
    }

    // ✅ Vérifie que seul le recruteur propriétaire peut la supprimer
    if (existingOffre.recruteurId !== userId) {
      return res.status(403).json({
        message:
          "Accès refusé : vous ne pouvez supprimer que vos propres offres.",
      });
    }

    await prisma.offre.delete({ where: { id: Number(id) } });
    res.json({ message: "Offre supprimée avec succès 🗑️" });
  } catch (error) {
    console.error("❌ Erreur suppression offre :", error);
    res
      .status(500)
      .json({ message: "Erreur lors de la suppression de l'offre" });
  }
};

/**
 * 🟣 Mettre à jour une offre
 */
export const updateOffre = async (req, res) => {
  const { id } = req.params;
  const { titre, description, entreprise, lieu, type, dateDebut, dateFin } =
    req.body;
  const userId = req.user?.id;

  try {
    const existingOffre = await prisma.offre.findUnique({
      where: { id: Number(id) },
    });

    if (!existingOffre) {
      return res.status(404).json({ message: "Offre introuvable" });
    }

    if (existingOffre.recruteurId !== userId) {
      return res.status(403).json({
        message:
          "Accès refusé : vous ne pouvez modifier que vos propres offres.",
      });
    }

    const offre = await prisma.offre.update({
      where: { id: Number(id) },
      data: {
        titre,
        description,
        entreprise,
        lieu,
        type,
        dateDebut: dateDebut ? new Date(dateDebut) : undefined,
        dateFin: dateFin ? new Date(dateFin) : undefined,
      },
    });

    res.json({
      message: "Offre mise à jour avec succès ✅",
      offre,
    });
  } catch (error) {
    console.error("❌ Erreur mise à jour offre :", error);
    res
      .status(500)
      .json({ message: "Erreur lors de la mise à jour de l'offre" });
  }
};
