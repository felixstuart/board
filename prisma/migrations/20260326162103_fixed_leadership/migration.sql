/*
  Warnings:

  - You are about to drop the column `ordId` on the `Media` table. All the data in the column will be lost.
  - Added the required column `orgId` to the `Media` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Media" DROP CONSTRAINT "Media_ordId_fkey";

-- DropIndex
DROP INDEX "Follower_store_id_key";

-- DropIndex
DROP INDEX "Reply_store_id_key";

-- AlterTable
ALTER TABLE "Follower" ADD CONSTRAINT "Follower_pkey" PRIMARY KEY ("store_id");

-- AlterTable
ALTER TABLE "Media" DROP COLUMN "ordId",
ADD COLUMN     "orgId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Reply" ADD CONSTRAINT "Reply_pkey" PRIMARY KEY ("store_id");

-- AddForeignKey
ALTER TABLE "Media" ADD CONSTRAINT "Media_orgId_fkey" FOREIGN KEY ("orgId") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
