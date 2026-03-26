/*
  Warnings:

  - You are about to drop the column `clubId` on the `Post` table. All the data in the column will be lost.
  - You are about to drop the `Club` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ClubHead` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_ClubToProfile` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Club" DROP CONSTRAINT "Club_orgId_fkey";

-- DropForeignKey
ALTER TABLE "ClubHead" DROP CONSTRAINT "ClubHead_clubId_fkey";

-- DropForeignKey
ALTER TABLE "ClubHead" DROP CONSTRAINT "ClubHead_userId_fkey";

-- DropForeignKey
ALTER TABLE "Post" DROP CONSTRAINT "Post_clubId_fkey";

-- DropForeignKey
ALTER TABLE "_ClubToProfile" DROP CONSTRAINT "_ClubToProfile_A_fkey";

-- DropForeignKey
ALTER TABLE "_ClubToProfile" DROP CONSTRAINT "_ClubToProfile_B_fkey";

-- AlterTable
ALTER TABLE "Organization" ADD COLUMN     "emailDomain" TEXT NOT NULL DEFAULT '';

-- AlterTable
ALTER TABLE "Post" DROP COLUMN "clubId";

-- DropTable
DROP TABLE "Club";

-- DropTable
DROP TABLE "ClubHead";

-- DropTable
DROP TABLE "_ClubToProfile";
