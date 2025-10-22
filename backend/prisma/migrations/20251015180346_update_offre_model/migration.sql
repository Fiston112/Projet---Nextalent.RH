/*
  Warnings:

  - The values [ENTREPRISE,RH] on the enum `Role` will be removed. If these variants are still used in the database, this will fail.
  - Added the required column `entreprise` to the `Offre` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lieu` to the `Offre` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Offre` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Role_new" AS ENUM ('ADMIN', 'CANDIDAT', 'ETUDIANT', 'RECRUTEUR');
ALTER TABLE "public"."User" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "User" ALTER COLUMN "role" TYPE "Role_new" USING ("role"::text::"Role_new");
ALTER TYPE "Role" RENAME TO "Role_old";
ALTER TYPE "Role_new" RENAME TO "Role";
DROP TYPE "public"."Role_old";
ALTER TABLE "User" ALTER COLUMN "role" SET DEFAULT 'ETUDIANT';
COMMIT;

-- AlterTable
ALTER TABLE "Offre" ADD COLUMN     "entreprise" TEXT NOT NULL,
ADD COLUMN     "lieu" TEXT NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;
