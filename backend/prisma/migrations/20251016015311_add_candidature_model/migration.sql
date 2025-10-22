/*
  Warnings:

  - You are about to drop the column `userId` on the `Candidature` table. All the data in the column will be lost.
  - Added the required column `etudiantId` to the `Candidature` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Candidature" DROP CONSTRAINT "Candidature_userId_fkey";

-- AlterTable
ALTER TABLE "Candidature" DROP COLUMN "userId",
ADD COLUMN     "etudiantId" INTEGER NOT NULL,
ADD COLUMN     "message" TEXT;

-- AddForeignKey
ALTER TABLE "Candidature" ADD CONSTRAINT "Candidature_etudiantId_fkey" FOREIGN KEY ("etudiantId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
