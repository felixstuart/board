/*
  Warnings:

  - You are about to drop the column `clubRole` on the `Club` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[linkname]` on the table `Club` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `linkname` to the `Club` table without a default value. This is not possible if the table is not empty.
  - Added the required column `orgId` to the `Club` table without a default value. This is not possible if the table is not empty.
  - Added the required column `orgId` to the `Post` table without a default value. This is not possible if the table is not empty.
  - Added the required column `orgId` to the `Profile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `orgId` to the `Reply` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Club" DROP COLUMN "clubRole",
ADD COLUMN     "linkname" TEXT NOT NULL,
ADD COLUMN     "orgId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Post" ADD COLUMN     "orgId" TEXT NOT NULL,
ADD COLUMN     "organizationId" TEXT;

-- AlterTable
ALTER TABLE "Profile" ADD COLUMN     "orgId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Reply" ADD COLUMN     "orgId" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "Organization" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "auth0Id" TEXT NOT NULL,

    CONSTRAINT "Organization_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Organization_id_key" ON "Organization"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Organization_name_key" ON "Organization"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Organization_auth0Id_key" ON "Organization"("auth0Id");

-- CreateIndex
CREATE UNIQUE INDEX "Club_linkname_key" ON "Club"("linkname");

-- AddForeignKey
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_orgId_fkey" FOREIGN KEY ("orgId") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Post" ADD CONSTRAINT "Post_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reply" ADD CONSTRAINT "Reply_orgId_fkey" FOREIGN KEY ("orgId") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Club" ADD CONSTRAINT "Club_orgId_fkey" FOREIGN KEY ("orgId") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
