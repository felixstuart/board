-- CreateTable
CREATE TABLE "Media" (
    "id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "orgId" TEXT NOT NULL,

    CONSTRAINT "Media_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Media_id_key" ON "Media"("id");

-- AddForeignKey
ALTER TABLE "Media" ADD CONSTRAINT "Media_orgId_fkey" FOREIGN KEY ("orgId") REFERENCES "Organization"("auth0Id") ON DELETE RESTRICT ON UPDATE CASCADE;
