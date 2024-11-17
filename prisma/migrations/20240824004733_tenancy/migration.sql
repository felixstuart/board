/*
  Warnings:

  - You are about to drop the column `data` on the `Post` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[tenant]` on the table `Organization` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `tenant` to the `Organization` table without a default value. This is not possible if the table is not empty.
  - Added the required column `postData` to the `Post` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Organization" ADD COLUMN     "tenant" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Post" DROP COLUMN "data",
ADD COLUMN     "postData" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Organization_tenant_key" ON "Organization"("tenant");
