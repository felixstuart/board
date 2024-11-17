/*
  Warnings:

  - You are about to drop the column `tenant` on the `Organization` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[assignedSubdomain]` on the table `Organization` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Organization_tenant_key";

-- AlterTable
ALTER TABLE "Organization" DROP COLUMN "tenant",
ADD COLUMN     "assignedSubdomain" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Organization_assignedSubdomain_key" ON "Organization"("assignedSubdomain");
