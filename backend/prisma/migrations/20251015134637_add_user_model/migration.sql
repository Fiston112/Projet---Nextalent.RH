/*
  Warnings:

  - The values [ADMIN,CANDIDAT] on the enum `Role` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `createdAt` on the `Candidature` table. All the data in the column will be lost.
  - You are about to drop the column `message` on the `Candidature` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `Candidature` table. All the data in the column will be lost.
  - You are about to drop the column `entreprise` on the `Offre` table. All the data in the column will be lost.
  - You are about to drop the column `lieu` on the `Offre` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Offre` table. All the data in the column will be lost.
  - You are about to drop the column `password` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `User` table. All the data in the column will be lost.
  - Added the required column `createurId` to the `Offre` table without a default value. This is not possible if the table is not empty.
  - Added the required column `motDePasse` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nom` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Role_new" AS ENUM ('ETUDIANT', 'ENTREPRISE', 'RH');
ALTER TABLE "public"."User" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "User" ALTER COLUMN "role" TYPE "Role_new" USING ("role"::text::"Role_new");
ALTER TYPE "Role" RENAME TO "Role_old";
ALTER TYPE "Role_new" RENAME TO "Role";
DROP TYPE "public"."Role_old";
ALTER TABLE "User" ALTER COLUMN "role" SET DEFAULT 'ETUDIANT';
COMMIT;

-- AlterTable
ALTER TABLE "Candidature" DROP COLUMN "createdAt",
DROP COLUMN "message",
DROP COLUMN "status",
ADD COLUMN     "datePoste" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "statut" TEXT NOT NULL DEFAULT 'EN_ATTENTE';

-- AlterTable
ALTER TABLE "Offre" DROP COLUMN "entreprise",
DROP COLUMN "lieu",
DROP COLUMN "updatedAt",
ADD COLUMN     "createurId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "password",
DROP COLUMN "updatedAt",
ADD COLUMN     "motDePasse" TEXT NOT NULL,
ADD COLUMN     "nom" TEXT NOT NULL,
ALTER COLUMN "role" SET DEFAULT 'ETUDIANT';

-- AddForeignKey
ALTER TABLE "Offre" ADD CONSTRAINT "Offre_createurId_fkey" FOREIGN KEY ("createurId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
