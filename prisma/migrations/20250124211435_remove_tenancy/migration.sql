/*
  Warnings:

  - You are about to drop the column `assignedSubdomain` on the `Organization` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Organization_assignedSubdomain_key";

-- AlterTable
ALTER TABLE "Organization" DROP COLUMN "assignedSubdomain";
