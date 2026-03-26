-- AlterTable
ALTER TABLE "Organization" ADD COLUMN     "calendarFeedUrl" TEXT NOT NULL DEFAULT '';

-- AddForeignKey
ALTER TABLE "Follower" ADD CONSTRAINT "Follower_follower_id_fkey" FOREIGN KEY ("follower_id") REFERENCES "Profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;
