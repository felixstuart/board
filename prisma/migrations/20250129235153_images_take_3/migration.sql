/*
  Warnings:

  - You are about to drop the column `orgId` on the `Media` table. All the data in the column will be lost.
  - Added the required column `ordId` to the `Media` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Media" DROP CONSTRAINT "Media_orgId_fkey";

-- DropIndex
DROP INDEX "Media_id_key";

-- AlterTable
ALTER TABLE "Media" DROP COLUMN "orgId",
ADD COLUMN     "ordId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Media" ADD CONSTRAINT "Media_ordId_fkey" FOREIGN KEY ("ordId") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
