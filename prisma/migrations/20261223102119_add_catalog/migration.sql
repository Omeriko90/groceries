-- AlterTable
ALTER TABLE "Item" ADD COLUMN     "listedAt" TIMESTAMP(3),
ADD COLUMN     "onList" BOOLEAN NOT NULL DEFAULT true;

UPDATE "Item" SET "listedAt" = "createdAt" WHERE "onList" = true;
